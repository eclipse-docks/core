import {
  AfterInvocationEvent,
  AfterToolCallEvent,
  Agent,
  BeforeModelCallEvent,
  BeforeToolCallEvent,
  Message,
  ModelStreamUpdateEvent,
  type FunctionTool,
  type Snapshot,
} from '@strands-agents/sdk';
import type { ModelProvider } from '../models/types';
import type { SystemPromptEnhancer } from '../specialists';
import { buildToolCatalog } from '../tools/catalog';
import type {
  ChatMessage,
  MessagePart,
  SessionAttachment,
  SpecialistRole,
  TokenUsage,
  ToolApprovalMode,
} from '../types';
import { createChatAgent, type CreateChatAgentOptions } from './agent-factory';
import type { ChatAppData } from './app-data';
import { chatSessionStore, type ImmutableSnapshotMeta } from './chat-session-store';
import type { ProgressListener } from './docks-model';
import { chatMessagesFromAgent, lastAssistantMessage, toolResultPayload } from './history';
import { buildInvokeContent } from './invoke-content';
import { messagePartFromModelStream, tokenUsageFromMetadata } from './stream-events';
import { toFunctionTool } from './tool-adapter';

export interface SessionHostTurnInput {
  sessionId: string;
  text: string;
  /** This turn's published attachments (payloads) — catalog + vision for invoke. */
  published?: SessionAttachment[];
  role: SpecialistRole;
  systemPrompt: string;
  approvalMode: ToolApprovalMode;
  memoryEnabled: boolean;
  title: string;
  attachments: ChatAppData['attachments'];
  model: CreateChatAgentOptions['model'];
  signal?: AbortSignal;
  onPart?: (part: MessagePart) => void;
  onProgress?: ProgressListener;
  ask: CreateChatAgentOptions['ask'];
  promptEnhancers?: SystemPromptEnhancer[];
  goal?: string;
  projectFolder?: string;
}

interface LiveAgent {
  agent: Agent;
  role: SpecialistRole;
  approvalMode: ToolApprovalMode;
  memoryEnabled: boolean;
  modelKey: string;
  projectFolder: string;
  commandTools: Set<string>;
  /** Rebuilt before the next turn when skills/memory contributions change. */
  stale: boolean;
  /** Updated each turn so one-shot hooks see the latest callbacks. */
  turn: SessionHostTurnInput | null;
  /** Token usage accumulated from modelMetadataEvent during the active turn. */
  turnUsage: TokenUsage;
  /** Start times for in-flight tools (for durationMs on streamed parts). */
  toolStartedAt: Map<string, number>;
}

function modelKey(model: CreateChatAgentOptions['model']): string {
  return `${model.modelId}|${model.baseUrl ?? ''}|${JSON.stringify(model.providerOptions ?? {})}`;
}

function appDataFor(input: SessionHostTurnInput): ChatAppData {
  return {
    v: 1,
    title: input.title,
    specialistMode: input.role,
    attachments: input.attachments,
  };
}

/** Owns one Strands Agent per chat and persists snapshots under AI Sessions. */
export class SessionHost {
  private readonly agents = new Map<string, LiveAgent>();

  /** Mark every live agent so the next turn rebuilds from the latest snapshot. */
  markAllStale(): void {
    for (const live of this.agents.values()) live.stale = true;
  }

  async deleteSession(sessionId: string): Promise<void> {
    this.agents.delete(sessionId);
    await chatSessionStore.delete(sessionId);
  }

  async listSnapshots(sessionId: string): Promise<ImmutableSnapshotMeta[]> {
    return chatSessionStore.listImmutable(sessionId);
  }

  async checkpoint(
    sessionId: string,
    label: string,
    meta: { title: string; role: SpecialistRole; attachments: ChatAppData['attachments'] },
  ): Promise<ImmutableSnapshotMeta | null> {
    const live = this.agents.get(sessionId);
    if (!live) return null;
    const createdAt = Date.now();
    const snapshot = live.agent.takeSnapshot({
      preset: 'session',
      appData: {
        v: 1,
        title: meta.title,
        specialistMode: meta.role,
        attachments: meta.attachments,
        kind: 'checkpoint',
        label,
        createdAt,
      },
    });
    const id = await chatSessionStore.saveImmutable(sessionId, snapshot, {
      kind: 'checkpoint',
      label,
    });
    return { id, kind: 'checkpoint', label, createdAt };
  }

  async restoreSnapshot(sessionId: string, snapshotId: string): Promise<ChatMessage[] | null> {
    const snapshot = await chatSessionStore.loadImmutable(sessionId, snapshotId);
    if (!snapshot) return null;
    await chatSessionStore.restore(sessionId, snapshot);
    const live = this.agents.get(sessionId);
    if (live) {
      try {
        live.agent.loadSnapshot(snapshot);
        live.stale = false;
        return chatMessagesFromAgent(live.agent.messages);
      } catch {
        live.stale = true;
      }
    }
    return projectSnapshotMessages(snapshot);
  }

  async forkSnapshot(
    sourceSessionId: string,
    snapshotId: string,
    newSessionId: string,
  ): Promise<boolean> {
    const snapshot = await chatSessionStore.loadImmutable(sourceSessionId, snapshotId);
    if (!snapshot) return false;
    await chatSessionStore.fork(sourceSessionId, snapshot, newSessionId);
    return true;
  }

  async runTurn(input: SessionHostTurnInput): Promise<{ message: ChatMessage; success: boolean }> {
    const live = await this.ensureAgent(input);
    live.turn = input;
    live.turnUsage = { inputTokens: 0, outputTokens: 0 };
    live.toolStartedAt.clear();

    try {
      const result = await live.agent.invoke(buildInvokeContent(input.text, input.published), {
        cancelSignal: input.signal,
      });

      const snapshot = live.agent.takeSnapshot({
        preset: 'session',
        appData: appDataFor(input),
      });
      await chatSessionStore.saveLatest(input.sessionId, snapshot);
      await chatSessionStore.saveImmutable(input.sessionId, snapshot, { kind: 'turn' });

      const usage = usageForTurn(result.metrics?.latestAgentInvocation?.usage, live.turnUsage);
      const message =
        lastAssistantMessage(live.agent.messages) ??
        ({
          id: `msg-${Date.now()}-a`,
          role: 'assistant',
          parts: [
            {
              type: 'text',
              text: result.stopReason === 'cancelled' ? 'Cancelled.' : '(no response)',
            },
          ],
          createdAt: Date.now(),
        } satisfies ChatMessage);

      return {
        message: {
          ...message,
          usage,
          routedModel: input.model.modelId,
          effort: input.model.effort,
        },
        success: result.stopReason !== 'cancelled',
      };
    } finally {
      live.turn = null;
    }
  }

  private async ensureAgent(input: SessionHostTurnInput): Promise<LiveAgent> {
    const key = modelKey(input.model);
    const existing = this.agents.get(input.sessionId);
    if (
      existing &&
      !existing.stale &&
      existing.role === input.role &&
      existing.approvalMode === input.approvalMode &&
      existing.memoryEnabled === input.memoryEnabled &&
      existing.modelKey === key &&
      existing.projectFolder === (input.projectFolder ?? '')
    ) {
      return existing;
    }

    const previous = existing?.agent;
    const agent = await createChatAgent({
      sessionId: input.sessionId,
      role: input.role,
      systemPrompt: input.systemPrompt,
      approvalMode: input.approvalMode,
      memoryEnabled: input.memoryEnabled,
      ask: input.ask,
      model: input.model,
      promptEnhancers: input.promptEnhancers,
      goal: input.goal,
      projectFolder: input.projectFolder,
      onProgress: (update) => {
        const live = this.agents.get(input.sessionId);
        live?.turn?.onProgress?.(update);
      },
    });

    const latest = await chatSessionStore.load(input.sessionId);
    const snapshot = latest ?? (previous ? previous.takeSnapshot({ preset: 'session' }) : null);
    if (snapshot) {
      try {
        agent.loadSnapshot(snapshot);
      } catch {
        // Invalid snapshot — start fresh; UI still has SessionRuntime history.
      }
    }

    const commandTools = new Set(
      buildToolCatalog(input.role)
        .map((tool) => tool.name)
        .filter((name) => name !== 'fetch' && name !== 'create_plan'),
    );
    const live: LiveAgent = {
      agent,
      role: input.role,
      approvalMode: input.approvalMode,
      memoryEnabled: input.memoryEnabled,
      modelKey: key,
      projectFolder: input.projectFolder ?? '',
      commandTools,
      stale: false,
      turn: null,
      turnUsage: { inputTokens: 0, outputTokens: 0 },
      toolStartedAt: new Map(),
    };
    this.attachHooks(input.sessionId, live);
    this.agents.set(input.sessionId, live);
    return live;
  }

  private attachHooks(sessionId: string, live: LiveAgent): void {
    live.agent.addHook(ModelStreamUpdateEvent, (event) => {
      const delta = tokenUsageFromMetadata(event.event);
      if (delta) {
        live.turnUsage.inputTokens += delta.inputTokens;
        live.turnUsage.outputTokens += delta.outputTokens;
      }
      const part = messagePartFromModelStream(sessionId, event.event);
      if (part) live.turn?.onPart?.(part.part);
    });

    live.agent.addHook(BeforeToolCallEvent, (event) => {
      const turn = live.turn;
      if (!turn?.onPart) return;
      const { toolUseId, name, input } = event.toolUse;
      live.toolStartedAt.set(toolUseId, Date.now());
      turn.onPart({
        type: 'tool',
        id: toolUseId,
        name,
        args: input,
        status: 'running',
      });
    });

    live.agent.addHook(AfterToolCallEvent, (event) => {
      const turn = live.turn;
      if (!turn?.onPart) return;
      const { toolUseId, name, input } = event.toolUse;
      const started = live.toolStartedAt.get(toolUseId);
      live.toolStartedAt.delete(toolUseId);
      const durationMs = started != null ? Math.max(0, Date.now() - started) : undefined;
      const status = event.error || event.result.status === 'error' ? 'error' : 'done';
      turn.onPart({
        type: 'tool',
        id: toolUseId,
        name,
        args: input,
        status,
        result: toolResultPayload(event.result.content),
        ...(durationMs != null ? { durationMs } : {}),
      });
    });

    live.agent.addHook(BeforeModelCallEvent, () => {
      const turn = live.turn;
      if (turn) this.refreshCommandTools(live, turn);
    });

    live.agent.addHook(AfterInvocationEvent, () => {
      const turn = live.turn;
      if (!turn) return;
      const snapshot = live.agent.takeSnapshot({
        preset: 'session',
        appData: appDataFor(turn),
      });
      void chatSessionStore.saveLatest(sessionId, snapshot).catch(() => undefined);
      void chatSessionStore
        .saveImmutable(sessionId, snapshot, { kind: 'turn' })
        .catch(() => undefined);
    });
  }

  private refreshCommandTools(live: LiveAgent, input: SessionHostTurnInput): void {
    const nextCommand = new Map(
      buildToolCatalog(input.role)
        .filter((tool) => tool.name !== 'fetch' && tool.name !== 'create_plan')
        .map((tool) => [tool.name, tool]),
    );

    for (const name of live.commandTools) {
      if (nextCommand.has(name)) continue;
      try {
        live.agent.toolRegistry.remove(name);
      } catch {
        // missing
      }
    }

    for (const [name, tool] of nextCommand) {
      if (live.commandTools.has(name)) continue;
      try {
        const fn: FunctionTool = toFunctionTool(tool, {
          sessionId: input.sessionId,
          role: input.role,
        });
        live.agent.toolRegistry.add(fn);
      } catch {
        // name collision — skip
      }
    }

    live.commandTools = new Set(nextCommand.keys());
  }
}

function usageForTurn(
  fromMetrics: { inputTokens?: number; outputTokens?: number } | undefined,
  fromStream: TokenUsage,
): TokenUsage | undefined {
  const inputTokens = Math.max(0, Math.round(fromMetrics?.inputTokens ?? fromStream.inputTokens));
  const outputTokens = Math.max(0, Math.round(fromMetrics?.outputTokens ?? fromStream.outputTokens));
  if (!inputTokens && !outputTokens) return undefined;
  return { inputTokens, outputTokens };
}

function projectSnapshotMessages(snapshot: Snapshot): ChatMessage[] | null {
  const raw = snapshot.data.messages;
  if (!Array.isArray(raw)) return null;
  try {
    const messages = raw.map((entry) => Message.fromJSON(entry as unknown as Parameters<typeof Message.fromJSON>[0]));
    return chatMessagesFromAgent(messages);
  } catch {
    return null;
  }
}

export const sessionHost = new SessionHost();

export type SessionHostModel = {
  modelId: string;
  provider: ModelProvider;
  providerOptions?: Record<string, unknown>;
  baseUrl?: string;
  apiKey?: string;
};
