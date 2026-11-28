import { describe, expect, it, vi } from 'vitest';
import { createIndexedDbRoot } from '@eclipse-docks/core';
import { Agent, BeforeModelCallEvent, FunctionTool, type Snapshot } from '@strands-agents/sdk';
import { ContextManager } from '@strands-agents/sdk/context-manager';
import { OpenAIModel } from '@strands-agents/sdk/models/openai';
import { HumanInTheLoop } from '@strands-agents/sdk/vended-interventions/hitl';
import { FileMemoryStore } from '@strands-agents/sdk/vended-memory-stores/file-memory-store';
import { DocksModel } from '../src/runtime/strands/docks-model';
import { DirectoryStorage } from '../src/runtime/strands/idb-storage';
import type { StreamChunk } from '../src/runtime/models/types';
import { scriptedProvider, text, toolCall, type ScriptedProvider } from './helpers/scripted-provider';

// Node's Blob survives fake-indexeddb's structured clone; jsdom's does not, and the full core API needs a DOM.
vi.mock('@eclipse-docks/core', () => import('../../core/src/core/filesys'));

const AGENT_ID = 'docks';
const STRUCTURED_OUTPUT_TOOL = 'strands_structured_output';

const newStorage = () => new DirectoryStorage(createIndexedDbRoot('chats', crypto.randomUUID()));
const docksModel = (provider: ScriptedProvider) => new DocksModel(provider, { modelId: 'scripted-model' });
const encode = (value: unknown) => new TextEncoder().encode(JSON.stringify(value));
const decode = (data: Uint8Array | null) => JSON.parse(new TextDecoder().decode(data!));

function namedTool(name: string, callback: () => string = () => `${name} ran`): FunctionTool {
  return new FunctionTool({ name, description: name, inputSchema: { type: 'object', properties: {} }, callback });
}

function chatAgent(provider: ScriptedProvider, options: ConstructorParameters<typeof Agent>[0] = {}): Agent {
  return new Agent({ id: AGENT_ID, printer: false, model: docksModel(provider), ...options });
}

describe('Strands SDK assumptions', () => {
  it('round-trips a session snapshot with appData through the IndexedDB storage', async () => {
    const storage = newStorage();
    const agent = chatAgent(scriptedProvider([[text('hello back')]]));
    await agent.invoke('hello');
    await storage.write('chat-1/snapshots/latest.json', encode(agent.takeSnapshot({ preset: 'session', appData: { title: 'Greeting' } })));

    const stored: Snapshot = decode(await storage.read('chat-1/snapshots/latest.json'));
    const restored = chatAgent(scriptedProvider([]));
    restored.loadSnapshot(stored);

    expect(stored.appData).toEqual({ title: 'Greeting' });
    expect(restored.messages.map((message) => message.toJSON())).toEqual(agent.messages.map((message) => message.toJSON()));
  });

  it('resolves retrieve_context from an archive copied to a new chat folder', async () => {
    const storage = newStorage();
    const body = Array.from({ length: 3000 }, (_, i) => `line ${i}`).join('\n');
    const first = chatAgent(scriptedProvider([[toolCall('c1', 'big_read', {})], [text('read it')]]), {
      tools: [namedTool('big_read', () => body)],
      contextManager: new ContextManager({ archive: { storage: storage.namespace('chat-a/archive') } }),
    });
    await first.invoke('read');
    const reference = /\[ref: ([^\]]+)\]/.exec(JSON.stringify(first.messages))?.[1];
    expect(reference).toBeDefined();
    expect(await storage.list('chat-a/archive/')).not.toHaveLength(0);

    for (const key of await storage.list('chat-a/')) {
      await storage.write(key.replace('chat-a/', 'chat-b/'), (await storage.read(key))!);
    }
    const provider = scriptedProvider([[toolCall('c2', 'retrieve_context', { reference, pattern: 'line 2999' })], [text('found')]]);
    const second = chatAgent(provider, {
      contextManager: new ContextManager({ archive: { storage: storage.namespace('chat-b/archive') } }),
    });
    second.loadSnapshot(first.takeSnapshot({ preset: 'session' }));
    await second.invoke('find the last line');

    const retrieved = provider.requests[1]?.messages.find((message) => message.role === 'tool' && message.toolCallId === 'c2');
    expect(retrieved?.content).toContain('line 2999');
  });

  it('applies tool registry changes from BeforeModelCallEvent to the next call of the same turn', async () => {
    const provider = scriptedProvider([[toolCall('c1', 'first_tool', {})], [text('done')]]);
    const agent = chatAgent(provider, { tools: [namedTool('first_tool')] });
    let calls = 0;
    agent.addHook(BeforeModelCallEvent, () => {
      calls += 1;
      if (calls !== 2) return;
      agent.toolRegistry.remove('first_tool');
      agent.toolRegistry.add(namedTool('second_tool'));
    });
    await agent.invoke('go');

    expect(provider.requests.map((request) => request.tools?.map((tool) => tool.name))).toEqual([['first_tool'], ['second_tool']]);
  });

  it('waits for an async ask before running the tool', async () => {
    let approve!: (approved: boolean) => void;
    const decision = new Promise<boolean>((resolve) => (approve = resolve));
    const ask = vi.fn(() => decision);
    const run = vi.fn(() => 'written');
    const agent = chatAgent(scriptedProvider([[toolCall('c1', 'write_file', {})], [text('done')]]), {
      tools: [namedTool('write_file', run)],
      interventions: [new HumanInTheLoop({ ask })],
    });
    const result = agent.invoke('write');
    await vi.waitFor(() => expect(ask).toHaveBeenCalledOnce());
    expect(run).not.toHaveBeenCalled();

    approve(true);
    await result;
    expect(run).toHaveBeenCalledOnce();
    expect(ask.mock.calls[0]).toEqual([expect.stringContaining('write_file')]);
  });

  const classifierModels: Array<[string, (decision: object) => DocksModel | OpenAIModel]> = [
    ['DocksModel', (decision) => docksModel(scriptedProvider([[toolCall('s1', STRUCTURED_OUTPUT_TOOL, decision)]]))],
    ['OpenAIModel', (decision) => openAIModelAnswering([toolCall('s1', STRUCTURED_OUTPUT_TOOL, decision)])],
  ];

  it.each(classifierModels)('lets the risk classifier on %s skip the ask', async (_name, classifierModel) => {
    const ask = vi.fn(async () => false);
    const run = vi.fn(() => 'listed');
    const agent = chatAgent(scriptedProvider([[toolCall('c1', 'list_files', {})], [text('done')]]), {
      auxModel: classifierModel({ requiresApproval: false, reason: 'read only' }),
      tools: [namedTool('list_files', run)],
      interventions: [new HumanInTheLoop({ classifier: true, ask })],
    });
    await agent.invoke('list');

    expect(ask).not.toHaveBeenCalled();
    expect(run).toHaveBeenCalledOnce();
  });

  it('keeps a writable FileMemoryStore on a storage view', async () => {
    const storage = newStorage();
    const store = new FileMemoryStore({ name: 'docks', storage: storage.namespace('memory'), writable: true });
    await store.add('The user prefers tabs over spaces');

    const hits = await store.search('tabs');
    expect(hits[0]?.content).toContain('prefers tabs');
    expect(await storage.list('memory/')).toHaveLength(1);
  });
});

/** An OpenAI chat model whose fetch streams the given chunks as one chat/completions response. */
function openAIModelAnswering(chunks: StreamChunk[]): OpenAIModel {
  const deltas = chunks.map((chunk, index) =>
    chunk.toolCall
      ? { tool_calls: [{ index, id: chunk.toolCall.id, type: 'function', function: { name: chunk.toolCall.name, arguments: chunk.toolCall.arguments } }] }
      : { content: chunk.text },
  );
  const events = [
    ...deltas.map((delta) => ({ choices: [{ index: 0, delta, finish_reason: null }] })),
    { choices: [{ index: 0, delta: {}, finish_reason: deltas.some((delta) => 'tool_calls' in delta) ? 'tool_calls' : 'stop' }] },
  ];
  const body = [...events.map((event) => `data: ${JSON.stringify({ id: 'r1', object: 'chat.completion.chunk', ...event })}`), 'data: [DONE]']
    .map((line) => `${line}\n\n`)
    .join('');
  const fetch = async () => new Response(body, { headers: { 'Content-Type': 'text/event-stream' } });
  return new OpenAIModel({
    api: 'chat',
    modelId: 'gpt-test',
    apiKey: 'test',
    clientConfig: { baseURL: 'http://openai.test/v1', fetch, dangerouslyAllowBrowser: true },
  });
}
