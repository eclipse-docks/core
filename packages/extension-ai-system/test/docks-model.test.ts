import { describe, expect, it } from 'vitest';
import {
  Agent,
  ImageBlock,
  JsonBlock,
  Message,
  ModelError,
  TextBlock,
  ToolResultBlock,
  ToolUseBlock,
  type ModelStreamEvent,
} from '@strands-agents/sdk';
import { DocksModel } from '../src/runtime/strands/docks-model';
import type { ModelProvider, StreamChunk } from '../src/runtime/models/types';
import { scriptedProvider, text, toolCall } from './helpers/scripted-provider';

async function collect(events: AsyncIterable<ModelStreamEvent>): Promise<ModelStreamEvent[]> {
  const all: ModelStreamEvent[] = [];
  for await (const event of events) all.push(event);
  return all;
}

const userText = (value: string) => new Message({ role: 'user', content: [new TextBlock(value)] });

describe('DocksModel', () => {
  it('maps provider chunks to the Strands event sequence', async () => {
    const provider = scriptedProvider([
      [
        { type: 'reasoning', text: 'think' },
        text('Hel'),
        text('lo'),
        { type: 'tool_call_delta', toolCall: { id: 'c1', name: 'read_file', arguments: '{"pa' } },
        toolCall('c1', 'read_file', { path: 'a' }),
        { type: 'usage', usage: { inputTokens: 10, outputTokens: 5 } },
        { type: 'done' },
      ],
    ]);
    const events = await collect(new DocksModel(provider, { modelId: 'm' }).stream([userText('hi')]));

    expect(events).toEqual([
      { type: 'modelMessageStartEvent', role: 'assistant' },
      { type: 'modelContentBlockStartEvent' },
      { type: 'modelContentBlockDeltaEvent', delta: { type: 'reasoningContentDelta', text: 'think' } },
      { type: 'modelContentBlockStopEvent' },
      { type: 'modelContentBlockStartEvent' },
      { type: 'modelContentBlockDeltaEvent', delta: { type: 'textDelta', text: 'Hel' } },
      { type: 'modelContentBlockDeltaEvent', delta: { type: 'textDelta', text: 'lo' } },
      { type: 'modelContentBlockStopEvent' },
      { type: 'modelContentBlockStartEvent', start: { type: 'toolUseStart', name: 'read_file', toolUseId: 'c1' } },
      { type: 'modelContentBlockDeltaEvent', delta: { type: 'toolUseInputDelta', input: '{"path":"a"}' } },
      { type: 'modelContentBlockStopEvent' },
      { type: 'modelMessageStopEvent', stopReason: 'toolUse' },
      { type: 'modelMetadataEvent', usage: { inputTokens: 10, outputTokens: 5, totalTokens: 15 } },
    ]);
  });

  it('maps messages, tool specs, and options to the provider request', async () => {
    const provider = scriptedProvider([[text('ok')]]);
    const model = new DocksModel(provider, { modelId: 'm', providerOptions: { temperature: 0 } });
    const image = new ImageBlock({ format: 'png', source: { bytes: new Uint8Array([1, 2, 3]) } });
    const messages = [
      new Message({ role: 'user', content: [new TextBlock('look'), image] }),
      new Message({
        role: 'assistant',
        content: [new TextBlock('reading'), new ToolUseBlock({ name: 'read_file', toolUseId: 'c1', input: { path: 'a' } })],
      }),
      new Message({
        role: 'user',
        content: [new ToolResultBlock({ toolUseId: 'c1', status: 'success', content: [new JsonBlock({ json: { ok: true } }), image] })],
      }),
    ];
    const toolSpecs = [{ name: 'read_file', description: 'Read', inputSchema: { type: 'object' as const } }];
    await collect(model.stream(messages, { systemPrompt: 'be brief', toolSpecs }));

    const imagePart = { type: 'image_url', image_url: { url: 'data:image/png;base64,AQID' } };
    expect(provider.requests[0]).toMatchObject({
      model: 'm',
      providerOptions: { temperature: 0 },
      tools: [{ name: 'read_file', description: 'Read', parameters: { type: 'object' } }],
      messages: [
        { role: 'system', content: 'be brief' },
        { role: 'user', content: [{ type: 'text', text: 'look' }, imagePart] },
        { role: 'assistant', content: 'reading', toolCalls: [{ id: 'c1', name: 'read_file', arguments: '{"path":"a"}' }] },
        { role: 'tool', toolCallId: 'c1', content: '{"ok":true}' },
        { role: 'user', content: [imagePart] },
      ],
    });
  });

  it('throws ModelError on an error chunk', async () => {
    const provider = scriptedProvider([[text('partial'), { type: 'error', error: 'quota exceeded' }]]);
    const stream = new DocksModel(provider, { modelId: 'm' }).stream([userText('hi')]);
    await expect(collect(stream)).rejects.toThrow(ModelError);
  });

  it('reports load progress through the side channel', async () => {
    const provider = scriptedProvider([[{ type: 'progress', text: 'Loading', progress: 0.5 }, text('ok')]]);
    const updates: unknown[] = [];
    await collect(new DocksModel(provider, { modelId: 'm' }, (update) => updates.push(update)).stream([userText('hi')]));
    expect(updates).toEqual([{ text: 'Loading', progress: 0.5 }]);
  });

  it('stops the provider through the cancel signal', async () => {
    let started!: () => void;
    const streaming = new Promise<void>((resolve) => (started = resolve));
    const provider: ModelProvider = {
      id: 'slow',
      listModels: () => [],
      async *stream(params): AsyncIterable<StreamChunk> {
        yield text('first');
        started();
        await new Promise((resolve) => params.signal?.addEventListener('abort', resolve));
      },
    };
    const agent = new Agent({ model: new DocksModel(provider, { modelId: 'm' }), printer: false });
    const result = agent.invoke('hi');
    await streaming;
    agent.cancel();
    expect((await result).stopReason).toBe('cancelled');
  });
});
