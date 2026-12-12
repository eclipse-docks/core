import { PROTOCOL_VERSION, RequestError, agent, methods, ndJsonStream } from '@agentclientprotocol/sdk';
import type { SessionHostTurnInput } from '../strands/session-host';
import { sessionHost } from '../strands/session-host';
import { pairByteStreams } from './byte-stream';
import { BUILTIN_AGENT_ID, BUILTIN_AGENT_LABEL, type AcpByteStream, type CodingAgentContribution } from './types';

const turns = new Map<string, SessionHostTurnInput>();

/** The client arms the host turn before session/prompt. Both sides share this process. */
export function armBuiltinTurn(acpSessionId: string, turn: SessionHostTurnInput): void {
  turns.set(acpSessionId, turn);
}

const HOST_MODES = [
  { id: 'build', name: 'Agent', description: 'Implement with tools' },
  { id: 'plan', name: 'Plan', description: 'Read the workspace and propose a plan' },
  { id: 'explore', name: 'Explore', description: 'Search and report, without edits' },
];

export function connectBuiltinAgent(): Promise<AcpByteStream> {
  const { local, remote } = pairByteStreams();
  const aborts = new Map<string, AbortController>();
  agent({ name: BUILTIN_AGENT_LABEL })
    .onRequest(methods.agent.initialize, async (ctx) => ({
      protocolVersion: ctx.params.protocolVersion || PROTOCOL_VERSION,
      agentInfo: { name: BUILTIN_AGENT_LABEL, title: BUILTIN_AGENT_LABEL, version: '0.0.0' },
    }))
    .onRequest(methods.agent.session.new, async () => {
      const sessionId = `builtin-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      return {
        sessionId,
        modes: { currentModeId: 'build', availableModes: HOST_MODES },
      };
    })
    .onRequest(methods.agent.session.setMode, async (ctx) => {
      const modeId = ctx.params.modeId;
      if (!HOST_MODES.some((mode) => mode.id === modeId)) {
        throw RequestError.invalidParams({ modeId });
      }
      return {};
    })
    .onRequest(methods.agent.session.prompt, async (ctx) => {
      const turn = turns.get(ctx.params.sessionId);
      turns.delete(ctx.params.sessionId);
      if (!turn) throw RequestError.invalidParams({ sessionId: ctx.params.sessionId });
      const controller = new AbortController();
      aborts.set(ctx.params.sessionId, controller);
      linkAbort(turn.signal, controller);
      linkAbort(ctx.signal, controller);
      const updates: Promise<unknown>[] = [];
      try {
        const result = await sessionHost.runTurn({
          ...turn,
          signal: controller.signal,
          onPart: (part) => {
            updates.push(
              ctx.client.notify(methods.client.session.update, {
                sessionId: ctx.params.sessionId,
                update: {
                  sessionUpdate: 'agent_message_chunk',
                  content: { type: 'text', text: '' },
                  _meta: { docksPart: part },
                },
              }),
            );
          },
          ask: async (prompt) => {
            const response = await ctx.client.request(methods.client.session.requestPermission, {
              sessionId: ctx.params.sessionId,
              toolCall: {
                toolCallId: `ask-${Date.now()}`,
                title: String(prompt),
                status: 'pending',
              },
              options: [
                { optionId: 'allow', name: 'Allow', kind: 'allow_once' },
                { optionId: 'deny', name: 'Deny', kind: 'reject_once' },
              ],
            });
            return response.outcome.outcome === 'selected' && response.outcome.optionId === 'allow';
          },
        });
        await Promise.all(updates);
        return {
          stopReason: result.success ? 'end_turn' : 'cancelled',
          _meta: { docksMessage: result.message },
        } as const;
      } finally {
        aborts.delete(ctx.params.sessionId);
      }
    })
    .onNotification(methods.agent.session.cancel, (ctx) => {
      aborts.get(ctx.params.sessionId)?.abort();
    })
    .connect(ndJsonStream(remote.writable, remote.readable));
  return Promise.resolve(local);
}

function linkAbort(signal: AbortSignal | undefined, controller: AbortController): void {
  if (!signal) return;
  if (signal.aborted) {
    controller.abort(signal.reason);
    return;
  }
  signal.addEventListener('abort', () => controller.abort(signal.reason), { once: true });
}

export const builtinCodingAgentContribution: CodingAgentContribution = {
  name: BUILTIN_AGENT_ID,
  id: BUILTIN_AGENT_ID,
  label: BUILTIN_AGENT_LABEL,
  detail: 'In-browser agent',
  usesHostModel: true,
  ranking: 0,
  connect: connectBuiltinAgent,
};
