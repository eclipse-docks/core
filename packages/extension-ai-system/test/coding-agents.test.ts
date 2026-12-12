/**
 * @vitest-environment jsdom
 */
import { contributionRegistry } from '@eclipse-docks/core';
import {
  PROTOCOL_VERSION,
  RequestError,
  agent,
  methods,
  ndJsonStream,
  type InitializeRequest,
} from '@agentclientprotocol/sdk';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  BUILTIN_AGENT_LABEL,
  SYSTEM_CODING_AGENTS,
  builtinCodingAgentContribution,
  codingAgentClient,
  codingAgentCwd,
  composerModel,
  listCodingAgents,
  pairByteStreams,
  resolveCodingAgent,
  type CodingAgentContribution,
  type CodingAgentModel,
} from '../src/runtime/agents';
import type { SessionHostTurnInput } from '../src/runtime/strands/session-host';
import { sessionHost } from '../src/runtime/strands/session-host';
import type { MessagePart } from '../src/runtime/types';

const hostTurn = { sessionId: 's1', text: 'hi' } as SessionHostTurnInput;

afterEach(() => {
  codingAgentClient.closeAll();
  contributionRegistry.unregisterContribution(SYSTEM_CODING_AGENTS, 'fake');
  contributionRegistry.unregisterContribution(SYSTEM_CODING_AGENTS, 'needs-auth');
  contributionRegistry.unregisterContribution(SYSTEM_CODING_AGENTS, 'failing');
  contributionRegistry.unregisterContribution(SYSTEM_CODING_AGENTS, 'progress');
  contributionRegistry.unregisterContribution(SYSTEM_CODING_AGENTS, 'model-agent');
  vi.restoreAllMocks();
});

describe('composer model', () => {
  const providers = [{
    id: 'openai',
    baseUrl: 'https://api.openai.com/v1',
    apiKey: 'sk-test',
    models: 'gpt-6-luna',
    enabled: true,
  }];

  it('keeps the provider model id and drops the provider prefix', () => {
    expect(composerModel('openai/gpt-6-luna', providers)).toEqual({
      id: 'gpt-6-luna',
      baseUrl: 'https://api.openai.com/v1',
      apiKey: 'sk-test',
    });
  });

  it('returns nothing when that provider is disabled or has no endpoint', () => {
    expect(composerModel('openai/gpt-6-luna', [{ ...providers[0], enabled: false }])).toBeUndefined();
    expect(composerModel('missing/gpt-6-luna', providers)).toBeUndefined();
    expect(composerModel('gpt-6-luna', providers)).toBeUndefined();
  });
});

describe('coding agents', () => {
  it('registers Builtin and falls back to it for an unknown id', () => {
    expect(builtinCodingAgentContribution.label).toBe(BUILTIN_AGENT_LABEL);
    if (!listCodingAgents().some((entry) => entry.id === 'builtin')) {
      contributionRegistry.registerContribution(SYSTEM_CODING_AGENTS, builtinCodingAgentContribution);
    }
    expect(resolveCodingAgent(undefined).id).toBe('builtin');
    expect(resolveCodingAgent('missing').label).toBe('Builtin');
  });

  it('speaks ACP to Builtin', async () => {
    if (!listCodingAgents().some((entry) => entry.id === 'builtin')) {
      contributionRegistry.registerContribution(SYSTEM_CODING_AGENTS, builtinCodingAgentContribution);
    }
    const parts: MessagePart[] = [];
    vi.spyOn(sessionHost, 'runTurn').mockImplementation(async (input) => {
      input.onPart?.({ type: 'text', text: 'hel' });
      input.onPart?.({ type: 'text', text: 'lo' });
      return {
        message: { id: 'm1', role: 'assistant', parts: [{ type: 'text', text: 'hello' }], createdAt: 1 },
        success: true,
      };
    });

    const result = await codingAgentClient.runTurn({
      docksSessionId: 'builtin-chat',
      agent: builtinCodingAgentContribution,
      cwd: 'App',
      text: 'hi',
      onPart: (part) => parts.push(part),
      builtinTurn: hostTurn,
    });

    expect(sessionHost.runTurn).toHaveBeenCalledOnce();
    expect(parts).toEqual([
      { type: 'text', text: 'hel' },
      { type: 'text', text: 'lo' },
    ]);
    expect(result.message).toMatchObject({ id: 'm1', parts: [{ type: 'text', text: 'hello' }] });
    expect(result.success).toBe(true);
  });

  it('delivers a fake peer update and permission request, and sends the project cwd', async () => {
    const seen: { cwd?: string; connectedCwd?: string; init?: InitializeRequest; allowed?: boolean } = {};
    const fake = fakeAgent(seen);
    contributionRegistry.registerContribution(SYSTEM_CODING_AGENTS, fake);
    const parts: MessagePart[] = [];

    const result = await codingAgentClient.runTurn({
      docksSessionId: 'fake-chat',
      agent: fake,
      cwd: codingAgentCwd(fake, 'App'),
      text: 'list files',
      onPart: (part) => parts.push(part),
      requestPermission: async (toolName, args) => {
        expect(toolName).toBe('shell');
        expect(args).toEqual({ cmd: 'ls' });
        return true;
      },
    });

    expect(seen.cwd).toBe('/mnt/App');
    expect(seen.connectedCwd).toBe('/mnt/App');
    expect(seen.init?.protocolVersion).toBe(PROTOCOL_VERSION);
    expect(capabilityEnabled(seen.init?.clientCapabilities)).toBe(false);
    expect(seen.allowed).toBe(true);
    expect(parts).toEqual([{ type: 'text', text: 'from-fake' }]);
    expect(result.message.parts).toEqual([{ type: 'text', text: 'from-fake' }]);
  });

  it('forwards setup progress while the agent connects', async () => {
    const progress = progressAgent();
    contributionRegistry.registerContribution(SYSTEM_CODING_AGENTS, progress);
    const lines: { text: string; replace?: boolean }[] = [];
    await codingAgentClient.runTurn({
      docksSessionId: 'progress-chat',
      agent: progress,
      cwd: '/',
      text: 'hello',
      onProgress: (update) => lines.push(update),
    });
    expect(lines).toEqual([
      { text: 'Starting Alpine…' },
      { text: '## 40%', replace: true },
    ]);
  });

  it('surfaces the agent error instead of the protocol wrapper', async () => {
    const failing = failingAgent();
    contributionRegistry.registerContribution(SYSTEM_CODING_AGENTS, failing);
    await expect(
      codingAgentClient.runTurn({
        docksSessionId: 'fail-chat',
        agent: failing,
        cwd: '/mnt/App',
        text: 'hello',
      }),
    ).rejects.toThrow('model offline');
    contributionRegistry.unregisterContribution(SYSTEM_CODING_AGENTS, 'failing');
  });

  it('reconnects a guest agent when the composer model changes', async () => {
    const seen: CodingAgentModel[] = [];
    const agent = modelAgent(seen);
    contributionRegistry.registerContribution(SYSTEM_CODING_AGENTS, agent);
    const first = { id: 'gpt-6-luna', baseUrl: 'https://api.openai.com/v1', apiKey: 'sk-test' };
    const second = { ...first, id: 'claude-sonnet-5-5' };
    await codingAgentClient.runTurn({ docksSessionId: 'model-chat', agent, cwd: '/', text: 'one', model: first });
    await codingAgentClient.runTurn({ docksSessionId: 'model-chat', agent, cwd: '/', text: 'two', model: first });
    await codingAgentClient.runTurn({ docksSessionId: 'model-chat', agent, cwd: '/', text: 'three', model: second });
    expect(seen.map((model) => model.id)).toEqual(['gpt-6-luna', 'claude-sonnet-5-5']);
  });

  it('shows an auth_required result with the advertised method', async () => {
    const needsAuth = authAgent();
    contributionRegistry.registerContribution(SYSTEM_CODING_AGENTS, needsAuth);
    const result = await codingAgentClient.runTurn({
      docksSessionId: 'auth-chat',
      agent: needsAuth,
      cwd: '/mnt/App',
      text: 'hello',
    });
    expect(result.success).toBe(false);
    expect(result.message.parts).toEqual([
      { type: 'text', text: 'Sign in required. Method: Log in to Fake.' },
    ]);
  });
});

function capabilityEnabled(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  return Object.values(value).some((item) => item === true || capabilityEnabled(item));
}

function fakeAgent(seen: { cwd?: string; connectedCwd?: string; init?: InitializeRequest; allowed?: boolean }): CodingAgentContribution {
  return {
    name: 'fake',
    id: 'fake',
    label: 'Fake',
    cwd: (folder) => `/mnt/${folder}`,
    async connect(target) {
      seen.connectedCwd = target?.cwd;
      const { local, remote } = pairByteStreams();
      agent({ name: 'Fake' })
        .onRequest(methods.agent.initialize, async (ctx) => {
          seen.init = ctx.params;
          return {
            protocolVersion: ctx.params.protocolVersion,
            agentInfo: { name: 'Fake', version: '0' },
            authMethods: [{ id: 'login', name: 'Log in to Fake' }],
          };
        })
        .onRequest(methods.agent.session.new, async (ctx) => {
          seen.cwd = ctx.params.cwd;
          return { sessionId: 'fake-session' };
        })
        .onRequest(methods.agent.session.prompt, async (ctx) => {
          await ctx.client.notify(methods.client.session.update, {
            sessionId: ctx.params.sessionId,
            update: {
              sessionUpdate: 'agent_message_chunk',
              content: { type: 'text', text: 'from-fake' },
            },
          });
          const permission = await ctx.client.request(methods.client.session.requestPermission, {
            sessionId: ctx.params.sessionId,
            toolCall: { toolCallId: 't1', title: 'shell', name: 'shell', rawInput: { cmd: 'ls' } },
            options: [
              { optionId: 'allow', name: 'Allow', kind: 'allow_once' },
              { optionId: 'deny', name: 'Deny', kind: 'reject_once' },
            ],
          });
          seen.allowed = permission.outcome.outcome === 'selected' && permission.outcome.optionId === 'allow';
          return { stopReason: 'end_turn' };
        })
        .connect(ndJsonStream(remote.writable, remote.readable));
      return local;
    },
  };
}

function modelAgent(seen: CodingAgentModel[]): CodingAgentContribution {
  return {
    name: 'model-agent',
    id: 'model-agent',
    label: 'Model',
    async connect(target) {
      if (target?.model) seen.push(target.model);
      const { local, remote } = pairByteStreams();
      agent({ name: 'Model' })
        .onRequest(methods.agent.initialize, async (ctx) => ({
          protocolVersion: ctx.params.protocolVersion,
          agentInfo: { name: 'Model', version: '0' },
        }))
        .onRequest(methods.agent.session.new, async () => ({ sessionId: `model-${seen.length}` }))
        .onRequest(methods.agent.session.prompt, async () => ({ stopReason: 'end_turn' }))
        .connect(ndJsonStream(remote.writable, remote.readable));
      return local;
    },
  };
}

function progressAgent(): CodingAgentContribution {
  return {
    name: 'progress',
    id: 'progress',
    label: 'Progress',
    async connect(target) {
      target?.onProgress?.({ text: 'Starting Alpine…' });
      target?.onProgress?.({ text: '## 40%', replace: true });
      const { local, remote } = pairByteStreams();
      agent({ name: 'Progress' })
        .onRequest(methods.agent.initialize, async (ctx) => ({
          protocolVersion: ctx.params.protocolVersion,
          agentInfo: { name: 'Progress', version: '0' },
        }))
        .onRequest(methods.agent.session.new, async () => ({ sessionId: 'progress-session' }))
        .onRequest(methods.agent.session.prompt, async () => ({ stopReason: 'end_turn' }))
        .connect(ndJsonStream(remote.writable, remote.readable));
      return local;
    },
  };
}

function failingAgent(): CodingAgentContribution {
  return {
    name: 'failing',
    id: 'failing',
    label: 'Failing',
    async connect() {
      const { local, remote } = pairByteStreams();
      agent({ name: 'Failing' })
        .onRequest(methods.agent.initialize, async (ctx) => ({
          protocolVersion: ctx.params.protocolVersion,
          agentInfo: { name: 'Failing', version: '0' },
        }))
        .onRequest(methods.agent.session.new, async () => ({ sessionId: 'failing-session' }))
        .onRequest(methods.agent.session.prompt, async () => {
          throw new Error('model offline');
        })
        .connect(ndJsonStream(remote.writable, remote.readable));
      return local;
    },
  };
}

function authAgent(): CodingAgentContribution {
  return {
    name: 'needs-auth',
    id: 'needs-auth',
    label: 'Needs auth',
    async connect() {
      const { local, remote } = pairByteStreams();
      agent({ name: 'Needs auth' })
        .onRequest(methods.agent.initialize, async (ctx) => ({
          protocolVersion: ctx.params.protocolVersion,
          agentInfo: { name: 'Needs auth', version: '0' },
          authMethods: [{ id: 'login', name: 'Log in to Fake' }],
        }))
        .onRequest(methods.agent.session.new, async () => {
          throw RequestError.authRequired();
        })
        .connect(ndJsonStream(remote.writable, remote.readable));
      return local;
    },
  };
}
