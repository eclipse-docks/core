import {
  PROTOCOL_VERSION,
  RequestError,
  client,
  methods,
  ndJsonStream,
  type ClientConnection,
  type SessionModeState,
} from '@agentclientprotocol/sdk';
import type { ChatMessage, MessagePart } from '../types';
import type { SessionHostTurnInput } from '../strands/session-host';
import { armBuiltinTurn } from './builtin-agent';
import {
  assistantTextMessage,
  mergeMessagePart,
  messageFromParts,
  messagePartFromUpdate,
} from './updates';
import type { AcpByteStream, CodingAgentConnectTarget, CodingAgentContribution, CodingAgentModel } from './types';

const AUTH_REQUIRED = RequestError.authRequired().code;
const CANCELLED = RequestError.requestCancelled().code;

export interface AgentModeChoice {
  id: string;
  name: string;
  description?: string;
}

export interface CodingTurnInput {
  docksSessionId: string;
  agent: CodingAgentContribution;
  cwd: string;
  text: string;
  modeId?: string;
  /** Composer model for a guest agent. A change closes the open stream. */
  model?: CodingAgentModel;
  signal?: AbortSignal;
  onPart?: (part: MessagePart) => void;
  onProgress?: CodingAgentConnectTarget['onProgress'];
  requestPermission?: (toolName: string, args: Record<string, unknown>) => Promise<boolean>;
  /** Present only for the in-process Builtin agent. */
  builtinTurn?: SessionHostTurnInput;
}

export interface CodingTurnResult {
  message: ChatMessage;
  success: boolean;
  modes?: AgentModeChoice[];
  currentModeId?: string;
}

interface LiveConnection {
  key: string;
  bytes: AcpByteStream;
  connection: ClientConnection;
  cwd: string;
  modelKey: string;
  acpSessionId?: string;
  authLabels: string[];
  modes?: SessionModeState | null;
  currentModeId?: string;
}

class CodingAgentClient {
  private readonly lives = new Map<string, LiveConnection>();
  private readonly parts = new Map<string, (part: MessagePart) => void>();
  private readonly asks = new Map<string, (toolName: string, args: Record<string, unknown>) => Promise<boolean>>();

  private readonly app = client({ name: 'Eclipse Docks' })
    .onRequest(methods.client.session.requestPermission, async (ctx) => {
      const ask = this.asks.get(ctx.params.sessionId);
      const tool = ctx.params.toolCall;
      const args =
        tool.rawInput && typeof tool.rawInput === 'object' && !Array.isArray(tool.rawInput)
          ? (tool.rawInput as Record<string, unknown>)
          : {};
      const allow = ask ? await ask(tool.name || tool.title || 'tool', args) : false;
      const kinds = new Set<string>(
        allow ? ['allow_once', 'allow_always'] : ['reject_once', 'reject_always'],
      );
      const option = ctx.params.options.find((item) => kinds.has(item.kind));
      if (!option) return { outcome: { outcome: 'cancelled' as const } };
      return { outcome: { outcome: 'selected' as const, optionId: option.optionId } };
    })
    .onNotification(methods.client.session.update, (ctx) => {
      if (ctx.params.update.sessionUpdate === 'current_mode_update') {
        const live = this.liveByAcpSession(ctx.params.sessionId);
        if (live) live.currentModeId = ctx.params.update.currentModeId;
        return;
      }
      const part = messagePartFromUpdate(ctx.params.update);
      if (!part) return;
      this.parts.get(ctx.params.sessionId)?.(part);
    });

  async runTurn(input: CodingTurnInput): Promise<CodingTurnResult> {
    try {
      const live = await this.open(input);
      return await this.prompt(live, input);
    } catch (error) {
      if (isAuthRequired(error)) {
        return {
          message: assistantTextMessage(authText(authLabelsOf(error))),
          success: false,
        };
      }
      throw new Error(agentErrorText(error), { cause: error });
    }
  }

  closeSession(docksSessionId: string): void {
    const prefix = `${docksSessionId}\0`;
    for (const live of [...this.lives.values()]) {
      if (live.key.startsWith(prefix)) this.closeLive(live);
    }
  }

  /** Drop open streams for an agent so the next prompt connects again. */
  closeAgent(agentId: string): void {
    const suffix = `\0${agentId}`;
    for (const live of [...this.lives.values()]) {
      if (live.key.endsWith(suffix)) this.closeLive(live);
    }
  }

  closeAll(): void {
    for (const live of [...this.lives.values()]) this.closeLive(live);
  }

  private async open(input: CodingTurnInput): Promise<LiveConnection> {
    const key = `${input.docksSessionId}\0${input.agent.id}`;
    const modelKey = modelFingerprint(input.model);
    const existing = this.lives.get(key);
    if (existing?.acpSessionId && existing.cwd === input.cwd && existing.modelKey === modelKey) return existing;
    if (existing) this.closeLive(existing);

    const bytes = await input.agent.connect({
      cwd: input.cwd,
      signal: input.signal,
      onProgress: input.onProgress,
      model: input.model,
    });
    const connection = this.app.connect(ndJsonStream(bytes.writable, bytes.readable));
    const live: LiveConnection = { key, bytes, connection, cwd: input.cwd, modelKey, authLabels: [] };
    this.lives.set(key, live);
    try {
      const initialized = await connection.agent.request(methods.agent.initialize, {
        protocolVersion: PROTOCOL_VERSION,
        clientInfo: { name: 'Eclipse Docks', version: '0.0.0' },
      });
      live.authLabels = (initialized.authMethods ?? []).map((method) => method.name || method.id);
      const created = await connection.agent.request(methods.agent.session.new, {
        cwd: input.cwd,
        mcpServers: [],
      });
      live.acpSessionId = created.sessionId;
      live.modes = created.modes;
      live.currentModeId = created.modes?.currentModeId;
      return live;
    } catch (error) {
      const labels = live.authLabels;
      this.closeLive(live);
      if (isAuthRequired(error)) throw stampAuthLabels(error, labels);
      throw error;
    }
  }

  private async prompt(live: LiveConnection, input: CodingTurnInput): Promise<CodingTurnResult> {
    const sessionId = live.acpSessionId;
    if (!sessionId) throw new Error('ACP session was not created');

    const bucket: MessagePart[] = [];
    this.parts.set(sessionId, (part) => {
      bucket.splice(0, bucket.length, ...mergeMessagePart(bucket, part));
      input.onPart?.(part);
    });
    if (input.requestPermission) this.asks.set(sessionId, input.requestPermission);

    const cancel = () => {
      void live.connection.agent.notify(methods.agent.session.cancel, { sessionId }).catch(() => undefined);
    };
    input.signal?.addEventListener('abort', cancel, { once: true });
    try {
      if (
        input.modeId &&
        live.modes?.availableModes.some((mode) => mode.id === input.modeId) &&
        input.modeId !== live.currentModeId
      ) {
        await live.connection.agent.request(methods.agent.session.setMode, { sessionId, modeId: input.modeId });
        live.currentModeId = input.modeId;
      }
      if (input.builtinTurn) armBuiltinTurn(sessionId, input.builtinTurn);
      const response = await live.connection.agent.request(
        methods.agent.session.prompt,
        { sessionId, prompt: [{ type: 'text', text: input.text }] },
        { cancellationSignal: input.signal },
      );
      const message = docksMessage(response._meta) ?? messageFromParts(bucket, response.stopReason);
      return {
        message,
        success: response.stopReason !== 'cancelled',
        modes: modeChoices(live.modes),
        currentModeId: live.currentModeId,
      };
    } catch (error) {
      if (isAuthRequired(error)) throw stampAuthLabels(error, live.authLabels);
      if (isCancelled(error)) {
        return {
          message: assistantTextMessage('Cancelled.'),
          success: false,
          modes: modeChoices(live.modes),
          currentModeId: live.currentModeId,
        };
      }
      throw error;
    } finally {
      input.signal?.removeEventListener('abort', cancel);
      this.parts.delete(sessionId);
      this.asks.delete(sessionId);
    }
  }

  private liveByAcpSession(sessionId: string): LiveConnection | undefined {
    for (const live of this.lives.values()) {
      if (live.acpSessionId === sessionId) return live;
    }
    return undefined;
  }

  private closeLive(live: LiveConnection): void {
    this.lives.delete(live.key);
    try {
      live.connection.close();
    } catch {
      // The peer may already have closed the stream.
    }
    void Promise.resolve(live.bytes.close()).catch(() => undefined);
  }
}

export const codingAgentClient = new CodingAgentClient();

function modelFingerprint(model: CodingAgentModel | undefined): string {
  if (!model) return '';
  return `${model.id}\0${model.baseUrl}\0${model.apiKey ?? ''}`;
}

function modeChoices(state: SessionModeState | null | undefined): AgentModeChoice[] | undefined {
  if (!state?.availableModes.length) return undefined;
  return state.availableModes.map((mode) => ({
    id: mode.id,
    name: mode.name,
    ...(mode.description ? { description: mode.description } : {}),
  }));
}

function docksMessage(meta: { docksMessage?: unknown } | null | undefined): ChatMessage | undefined {
  const message = meta?.docksMessage;
  if (!message || typeof message !== 'object') return undefined;
  const record = message as ChatMessage;
  if (record.role !== 'assistant' || !Array.isArray(record.parts)) return undefined;
  return record;
}

function authText(labels: string[]): string {
  if (!labels.length) return 'Sign in required.';
  return `Sign in required. Method: ${labels.join(', ')}.`;
}

function stampAuthLabels(error: unknown, labels: string[]): unknown {
  if (error && typeof error === 'object') (error as { authLabels?: string[] }).authLabels = labels;
  return error;
}

function authLabelsOf(error: unknown): string[] {
  const labels = (error as { authLabels?: unknown }).authLabels;
  if (!Array.isArray(labels)) return [];
  return labels.filter((label): label is string => typeof label === 'string');
}

function agentErrorText(error: unknown): string {
  if (error instanceof RequestError && error.data && typeof error.data === 'object') {
    const details = (error.data as { details?: unknown }).details;
    if (typeof details === 'string' && details.trim()) return details;
  }
  return error instanceof Error ? error.message : String(error);
}

function isAuthRequired(error: unknown): boolean {
  return error instanceof RequestError && error.code === AUTH_REQUIRED;
}

function isCancelled(error: unknown): boolean {
  return error instanceof RequestError && error.code === CANCELLED;
}
