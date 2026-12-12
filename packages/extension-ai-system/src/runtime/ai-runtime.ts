import {
  enterToastQuiet,
  persistenceService,
  publish,
  subscribe,
  TOPIC_CONTRIBUTEIONS_CHANGED,
  workspaceService,
  type ContributionChangeEvent,
} from '@eclipse-docks/core';
import type {
  AiSession,
  ChatMessage,
  EffortLevel,
  MessagePart,
  ModelPolicy,
  PermissionAction,
  PromptAttachment,
  SessionAttachment,
  SpecialistRole,
  ToolApprovalMode,
} from './types';
import { MAX_ATTACHMENTS, toFileRefPart, toSessionAttachment } from './attachments/attachments';
import {
  ModelRouter,
  OpenAICompatibleProvider,
  ProviderRegistry,
  PROVIDERS_PERSIST_KEY,
  catalogFromSettings,
  defaultProvidersSettings,
  listConfiguredModelIds,
  listProviderPresets as collectProviderPresets,
  listedProviderModels,
  loadModelsCatalog,
  normalizeProvidersSettings,
  parseModelIds,
} from './models';
import type {
  ModelProvider,
  ProviderModelChoice,
  ProviderPreset,
  ProvidersSettings,
  RouteRequest,
} from './models';
import { setShellPromptHandler } from './tools';
import type { ShellPromptRequest, PermissionHandler } from './tools';
import { SessionRuntime } from './session';
import {
  attachmentUri,
  removeAttachmentFromWorkspace,
  syncAttachmentsToWorkspace,
} from './attachments/session-workspace';
import { systemPromptFor } from './specialists';
import type { SystemPromptEnhancer } from './specialists';
import { registerSkillMarkdown } from './skills/skills';
import { SYSTEM_SKILLS } from './skills/skills';
import { TOPIC } from './constants';
import { SYSTEM_MEMORY } from './memory/memory-types';
import { sessionHost } from './strands/session-host';
import {
  BUILTIN_AGENT_ID,
  SYSTEM_CODING_AGENTS,
  codingAgentClient,
  codingAgentCwd,
  composerModel,
  effectiveProjectFolder,
  projectFoldersFrom,
  resolveCodingAgent,
} from './agents';
import type { ImmutableSnapshotMeta } from './strands/chat-session-store';

const PERSIST_KEY = 'ai/v1/state';
const PREVIOUS_PERSIST_KEY = 'cognitive/v1/state';
const PREVIOUS_PROVIDERS_PERSIST_KEY = 'cognitive/v1/providers';

export class AiRuntime {
  readonly sessions = new SessionRuntime();
  readonly providers = new ProviderRegistry();
  readonly models = new ModelRouter();

  private policy: ModelPolicy = { mode: 'auto', optimizeFor: 'balance' };
  private providersSettings: ProvidersSettings = defaultProvidersSettings();
  private approvalMode: ToolApprovalMode = 'auto_safe';
  /** Cross-session MemoryManager (search/add/inject). Off until the user enables it. */
  private memoryEnabled = false;
  private promptEnhancers: SystemPromptEnhancer[] = [];
  private permissionOverride: PermissionHandler | null = null;
  private permissionResolvers = new Map<string, (action: PermissionAction) => void>();
  private questionResolvers = new Map<string, (answer: string | undefined) => void>();
  private started = false;
  private ready: Promise<void> = Promise.resolve();
  private lastAgentId = BUILTIN_AGENT_ID;
  private lastProjectFolder: string | undefined;

  start(): void {
    if (this.started) return;
    this.started = true;
    this.applyProvidersSettings(defaultProvidersSettings(), { persist: false, emit: false });
    setShellPromptHandler((request) => this.requestQuestion(request));
    subscribe(TOPIC_CONTRIBUTEIONS_CHANGED, (event: ContributionChangeEvent) => {
      if (event.target === SYSTEM_SKILLS || event.target === SYSTEM_MEMORY) sessionHost.markAllStale();
      if (event.target === SYSTEM_CODING_AGENTS) {
        codingAgentClient.closeAll();
        this.warmCodingAgent(this.sessions.focused()?.agentId ?? this.lastAgentId);
      }
    });
    this.ready = this.hydrateAll();
  }

  /** Resolves after initial provider/settings hydrate. */
  whenReady(): Promise<void> {
    this.start();
    return this.ready;
  }

  getProvidersSettings(): ProvidersSettings {
    return structuredClone(this.providersSettings);
  }

  /** Providers the settings ID column can offer: OpenAI, Ollama, and activated plugins. */
  listProviderPresets(): ProviderPreset[] {
    return collectProviderPresets(this.providers.listExternal());
  }

  /** Models a registered provider can list. Local providers (WebLLM) resolve without a network call. */
  async listProviderModels(providerId: string): Promise<ProviderModelChoice[]> {
    const provider = this.providers.listExternal().find((item) => item.id === providerId);
    if (!provider) {
      return collectProviderPresets().find((preset) => preset.id === providerId)?.catalog ?? [];
    }
    return listedProviderModels(provider);
  }

  /** Models the user selected in AI Settings (`providerId/modelId`). */
  listConfiguredModels(): string[] {
    return listConfiguredModelIds(this.providersSettings);
  }

  async setProvidersSettings(settings: ProvidersSettings): Promise<void> {
    this.applyProvidersSettings(settings, { persist: true, emit: true });
  }

  /**
   * Register a plugin ModelProvider (e.g. WebLLM) that survives settings rebuilds.
   * `listModels()` feeds the settings editor. Chat and routing use only the models saved for that provider.
   */
  registerExternalProvider(provider: ModelProvider): void {
    this.providers.registerExternal(provider);
    // Drop any HTTP wrapper created before this plugin loaded (empty URL becomes 127.0.0.1).
    this.applyProvidersSettings(this.providersSettings, { persist: false, emit: true });
  }

  unregisterExternalProvider(id: string): void {
    this.providers.unregisterExternal(id);
    this.applyProvidersSettings(this.providersSettings, { persist: false, emit: true });
  }

  /** Append instructions to the specialist system prompt (e.g. RAG guidance). */
  addSystemPromptEnhancer(enhancer: SystemPromptEnhancer): () => void {
    this.promptEnhancers.push(enhancer);
    return () => {
      this.promptEnhancers = this.promptEnhancers.filter((e) => e !== enhancer);
    };
  }

  /**
   * Register a Cursor-compatible SKILL.md document on {@link SYSTEM_SKILLS}.
   * Relevant skills are selected into the specialist prompt each turn.
   */
  addSkillMarkdown(raw: string): () => void {
    return registerSkillMarkdown(raw);
  }

  /** First catalog model for the default provider — used by Manual routing. */
  defaultModelId(): string {
    const catalog = catalogFromSettings(this.providersSettings);
    const preferred = catalog.find((e) => e.providerId === this.providersSettings.defaultProviderId);
    return preferred?.id ?? catalog[0]?.id ?? 'openai/gpt-4o-mini';
  }

  setModelPolicy(policy: ModelPolicy): void {
    const next = normalizeModelPolicy(policy) ?? this.policy;
    if (sameModelPolicy(this.policy, next)) return;
    this.policy = next;
    void this.persist();
  }

  getModelPolicy(): ModelPolicy {
    return this.policy;
  }

  getApprovalMode(): ToolApprovalMode {
    return this.approvalMode;
  }

  getMemoryEnabled(): boolean {
    return this.memoryEnabled;
  }

  setMemoryEnabled(enabled: boolean): void {
    if (this.memoryEnabled === enabled) return;
    this.memoryEnabled = enabled;
    sessionHost.markAllStale();
    publish(TOPIC.memoryEnabledChanged, enabled);
    void this.persist();
  }

  /** New chats copy the last selected agent and project folder. */
  createChat(input: { title?: string } = {}): AiSession {
    this.start();
    const session = this.sessions.createSession({
      title: input.title ?? 'Chat',
      agentId: this.lastAgentId,
      projectFolder: this.lastProjectFolder,
    });
    this.commitSessions();
    return session;
  }

  setCodingAgent(id: string, sessionId?: string): void {
    this.start();
    let agentId = BUILTIN_AGENT_ID;
    try {
      agentId = resolveCodingAgent(id).id;
    } catch {
      return;
    }
    const sid = this.ensureSessionId(sessionId);
    const session = this.sessions.get(sid);
    if (!session || session.agentId === agentId) return;
    codingAgentClient.closeSession(sid);
    this.lastAgentId = agentId;
    this.sessions.update(sid, { agentId, agentModes: undefined, agentModeId: undefined });
    this.commitSessions();
    this.warmCodingAgent(agentId);
  }

  /** Boot a guest agent ahead of the first prompt when that agent supports it. */
  private warmCodingAgent(id: string): void {
    try {
      const agent = resolveCodingAgent(id);
      void Promise.resolve(agent.warm?.()).catch(() => undefined);
    } catch {
      // The agent may not be registered yet during early hydrate.
    }
  }

  /** Point the focused chat's agent at another machine and drop its open stream. */
  async setAgentMachine(id: string, sessionId?: string): Promise<void> {
    this.start();
    const session = this.sessions.get(this.ensureSessionId(sessionId));
    if (!session) return;
    let agent;
    try {
      agent = resolveCodingAgent(session.agentId);
    } catch {
      return;
    }
    if (!agent.listMachines || !agent.selectMachine) return;
    const listed = await agent.listMachines();
    if (listed.selected === id || !listed.choices.some((choice) => choice.id === id)) return;
    await agent.selectMachine(id);
    codingAgentClient.closeAgent(agent.id);
    this.warmCodingAgent(agent.id);
  }

  setProjectFolder(name: string | undefined, sessionId?: string): void {
    this.start();
    const sid = this.ensureSessionId(sessionId);
    const session = this.sessions.get(sid);
    if (!session || session.projectFolder === name) return;
    codingAgentClient.closeSession(sid);
    this.lastProjectFolder = name;
    this.sessions.update(sid, { projectFolder: name });
    this.commitSessions();
  }

  /** Builtin keeps the host specialist mode. Other agents store the ACP mode id. */
  setAgentMode(modeId: string, sessionId?: string): void {
    this.start();
    const sid = this.ensureSessionId(sessionId);
    const session = this.sessions.get(sid);
    if (!session) return;
    let usesHostModel = true;
    try {
      usesHostModel = resolveCodingAgent(session.agentId).usesHostModel === true;
    } catch {
      usesHostModel = true;
    }
    if (usesHostModel) {
      if (modeId === 'build' || modeId === 'plan' || modeId === 'explore') this.setSpecialistMode(modeId, sid);
      return;
    }
    if (session.agentModeId === modeId) return;
    this.sessions.update(sid, { agentModeId: modeId });
    this.commitSessions();
  }

  setSpecialistMode(mode: SpecialistRole, sessionId?: string): void {
    if (mode !== 'build' && mode !== 'plan' && mode !== 'explore') return;
    const id = this.ensureSessionId(sessionId);
    const session = this.sessions.get(id);
    if (!session || session.specialistMode === mode) return;
    this.sessions.update(id, { specialistMode: mode });
    this.commitSessions();
  }

  setApprovalMode(mode: ToolApprovalMode): void {
    const changed = this.approvalMode !== mode;
    this.approvalMode = mode;
    this.permissionOverride = null;
    if (!changed) return;
    sessionHost.markAllStale();
    publish(TOPIC.approvalModeChanged, mode);
    void this.persist();
  }

  /** Low-level override; prefer {@link setApprovalMode} for the convenience modes. */
  setPermissionPolicy(policy: 'ask' | 'allow' | 'deny' | PermissionHandler): void {
    if (typeof policy === 'function') {
      this.permissionOverride = policy;
      return;
    }
    this.permissionOverride = null;
    if (policy === 'allow') this.setApprovalMode('auto_all');
    else this.setApprovalMode('manual');
  }

  resolveQuestion(requestId: string, answer: string | undefined): void {
    const resolve = this.questionResolvers.get(requestId);
    if (!resolve) return;
    this.questionResolvers.delete(requestId);
    this.resumeAfterWait();
    resolve(answer);
  }

  resolvePermission(requestId: string, action: PermissionAction): void {
    const resolve = this.permissionResolvers.get(requestId);
    if (!resolve) return;
    this.permissionResolvers.delete(requestId);
    this.resumeAfterWait();
    resolve(action);
  }

  private resumeAfterWait(): void {
    const focused = this.sessions.focused();
    if (focused?.status !== 'waiting_approval') return;
    this.sessions.update(focused.id, { status: 'running' });
    this.emitSessions();
  }

  /** Emit session list changes and persist them. */
  commitSessions(): void {
    this.emitSessions();
    void this.persist();
  }

  /** Ensure a focused session exists and return its id. */
  ensureSessionId(sessionId?: string): string {
    this.start();
    if (sessionId && this.sessions.get(sessionId)) {
      this.sessions.focus(sessionId);
      return sessionId;
    }
    const focused = this.sessions.focused();
    if (focused) return focused.id;
    return this.sessions.createSession({
      agentId: this.lastAgentId,
      projectFolder: this.lastProjectFolder,
    }).id;
  }

  /** Store attachment payloads on the session and publish them under AI Sessions/<sessionId>/attachments/. */
  async addAttachments(
    sessionId: string | undefined,
    attachments: PromptAttachment[],
  ): Promise<SessionAttachment[]> {
    const id = this.ensureSessionId(sessionId);
    const session = this.sessions.get(id);
    if (!session || !attachments.length) return [];

    const room = Math.max(0, MAX_ATTACHMENTS - (session.attachments?.length ?? 0));
    const accepted = attachments.slice(0, room).map((attachment) => {
      const stored = toSessionAttachment(attachment);
      return { ...stored, path: attachmentUri(id, stored) };
    });
    if (!accepted.length) return [];

    this.sessions.update(id, {
      attachments: [...(session.attachments ?? []), ...accepted],
    });
    this.commitSessions();
    await this.mirrorAttachments(id, accepted).catch(() => undefined);
    return accepted;
  }

  /** Remove an attachment payload from the session store and AI Sessions folder. */
  removeAttachment(sessionId: string, attachmentId: string): boolean {
    const session = this.sessions.get(sessionId);
    if (!session) return false;
    const removed = (session.attachments ?? []).find((a) => a.id === attachmentId);
    const next = (session.attachments ?? []).filter((a) => a.id !== attachmentId);
    if (next.length === (session.attachments?.length ?? 0)) return false;
    this.sessions.update(sessionId, { attachments: next });
    this.commitSessions();
    if (removed) void removeAttachmentFromWorkspace(sessionId, removed);
    return true;
  }

  /** Drop a session and its AI Sessions folder. */
  removeSession(sessionId: string): boolean {
    const ok = this.sessions.remove(sessionId);
    if (!ok) return false;
    this.emitSessions();
    void (async () => {
      await sessionHost.deleteSession(sessionId).catch(() => undefined);
      await this.persist();
    })();
    return true;
  }

  /** Alias for {@link removeSession} (façade name from the Strands migration). */
  deleteSession(sessionId: string): boolean {
    return this.removeSession(sessionId);
  }

  /** Write an immutable checkpoint snapshot for the focused chat. */
  async checkpoint(sessionId?: string, label?: string): Promise<ImmutableSnapshotMeta | null> {
    this.start();
    await this.ready;
    const id = this.ensureSessionId(sessionId);
    const session = this.sessions.get(id);
    if (!session) return null;
    const meta = await sessionHost.checkpoint(id, label?.trim() || 'Checkpoint', {
      title: session.title,
      role: session.specialistMode,
      attachments: (session.attachments ?? []).map((a) => ({
        id: a.id,
        name: a.name,
        mime: a.mime,
        kind: a.kind,
      })),
    });
    // Keep the in-memory SessionRuntime checkpoint list for the existing UI until Phase 2.
    this.sessions.checkpoint(id, label);
    this.commitSessions();
    return meta;
  }

  listSnapshots(sessionId?: string): Promise<ImmutableSnapshotMeta[]> {
    const id = sessionId ?? this.sessions.focused()?.id;
    if (!id) return Promise.resolve([]);
    return sessionHost.listSnapshots(id);
  }

  async restoreSnapshot(sessionId: string, snapshotId: string): Promise<boolean> {
    this.start();
    await this.ready;
    const history = await sessionHost.restoreSnapshot(sessionId, snapshotId);
    if (!history) return false;
    this.sessions.update(sessionId, { history, status: 'idle' });
    this.commitSessions();
    return true;
  }

  async prompt(input: {
    sessionId?: string;
    text: string;
    /** New payloads to store on the session and publish as refs in this turn. */
    attachments?: PromptAttachment[];
    /** Already-stored session attachment ids to publish as refs in this turn. */
    attachmentIds?: string[];
    role?: SpecialistRole;
    signal?: AbortSignal;
  }): Promise<ChatMessage> {
    this.start();
    const session =
      (input.sessionId ? this.sessions.get(input.sessionId) : this.sessions.focused()) ??
      this.sessions.createSession({
        agentId: this.lastAgentId,
        projectFolder: this.lastProjectFolder,
      });

    const text = input.text.trim();
    const messageId = `msg-${Date.now()}-u`;
    const fresh = (input.attachments ?? []).slice(0, MAX_ATTACHMENTS).map((attachment) => {
      const stored = toSessionAttachment(attachment, { messageId });
      return { ...stored, path: attachmentUri(session.id, stored) };
    });
    if (fresh.length) {
      this.sessions.update(session.id, {
        attachments: [...(this.sessions.get(session.id)?.attachments ?? []), ...fresh],
      });
      await this.mirrorAttachments(session.id, fresh);
    }

    const existingIds = (input.attachmentIds ?? []).filter(Boolean);
    const stored = this.sessions.get(session.id)?.attachments ?? [];
    const byId = new Map(stored.map((a) => [a.id, a]));
    const published: SessionAttachment[] = [];
    for (const item of fresh) published.push(item);
    for (const id of existingIds) {
      const found = byId.get(id);
      if (found && !published.some((p) => p.id === found.id)) published.push(found);
    }

    if (!text && !published.length) {
      throw new Error('Prompt requires text or at least one attachment');
    }

    // Ensure already-stored attachments are present under AI Sessions.
    if (published.length) {
      await this.mirrorAttachments(session.id, published).catch(() => undefined);
    }

    const parts: MessagePart[] = [];
    if (text) parts.push({ type: 'text', text });
    for (const item of published) {
      parts.push(toFileRefPart({ ...item, path: item.path || attachmentUri(session.id, item) }));
    }

    const promptSummary = summarizePrompt(
      text,
      published.map((a) => ({ name: a.name, kind: a.kind })),
    );

    const userMessage: ChatMessage = {
      id: messageId,
      role: 'user',
      parts,
      createdAt: Date.now(),
    };
    this.sessions.addMessage(session.id, userMessage);
    if (isDefaultChatTitle(session.title)) {
      this.sessions.update(session.id, { title: titleFromPrompt(promptSummary) });
    }
    this.sessions.update(session.id, { status: 'running' });
    // Publish immediately so the user bubble appears before the model turn starts.
    this.emitSessions();

    const role = input.role ?? session.specialistMode ?? 'build';
    const goal = promptSummary;
    const liveSession = this.sessions.get(session.id)!;
    let contribution;
    try {
      contribution = resolveCodingAgent(liveSession.agentId);
    } catch (err) {
      const missing: ChatMessage = {
        id: `msg-${Date.now()}-e`,
        role: 'assistant',
        parts: [{ type: 'text', text: err instanceof Error ? err.message : 'No coding agent is registered' }],
        createdAt: Date.now(),
      };
      this.sessions.addMessage(session.id, missing);
      this.sessions.update(session.id, { status: 'idle' });
      this.emitSessions();
      return missing;
    }
    const projectFolder = await this.resolveProjectFolder(liveSession);
    const cwd = codingAgentCwd(contribution, projectFolder);

    let resolved: ReturnType<ModelRouter['resolve']> | undefined;
    const routeReq: RouteRequest = {
      role,
      complexity: Math.min(1, text.length / 800),
      requireTools: true,
    };
    await loadModelsCatalog().catch(() => undefined);
    if (contribution.usesHostModel) {
      resolved = this.models.resolve(routeReq, this.policy);
      publish(TOPIC.modelRouted, resolved);
      const provider = this.providers.resolveProvider(resolved.model) ?? this.providers.list()[0];
      if (!provider) {
        const err: ChatMessage = {
          id: `msg-${Date.now()}-e`,
          role: 'assistant',
          parts: [{ type: 'text', text: 'No model provider configured. Open AI Settings to add one.' }],
          createdAt: Date.now(),
        };
        this.sessions.addMessage(session.id, err);
        this.sessions.update(session.id, { status: 'idle' });
        this.emitSessions();
        return err;
      }
    }
    const guestModel = contribution.usesHostModel
      ? undefined
      : composerModel(
          this.models.resolve(routeReq, this.policy).model,
          this.providersSettings.providers,
        );

    const leaveToastQuiet = enterToastQuiet();
    let result: { message: ChatMessage; success: boolean };
    try {
      const turn = await codingAgentClient.runTurn({
        docksSessionId: session.id,
        agent: contribution,
        cwd,
        text: text || promptSummary,
        modeId: contribution.usesHostModel ? undefined : liveSession.agentModeId,
        model: guestModel,
        signal: input.signal,
        onPart: (part) => publish(TOPIC.messagePart, { sessionId: session.id, part }),
        onProgress: (update) => publish(TOPIC.messagePart, {
          sessionId: session.id,
          setup: true,
          replace: update.replace,
          part: { type: 'text', text: update.text },
        }),
        requestPermission: async (toolName, args) => {
          const req = { toolName, args, sessionId: session.id };
          const action = this.permissionOverride
            ? await this.permissionOverride(req)
            : await this.requestPermission(req);
          return action === 'allow';
        },
        builtinTurn: contribution.usesHostModel && resolved ? this.builtinTurn(liveSession, {
          text,
          published,
          role,
          goal,
          projectFolder,
          resolved,
          signal: input.signal,
        }) : undefined,
      });
      if (turn.modes) {
        const current = this.sessions.get(session.id);
        this.sessions.update(session.id, {
          agentModes: turn.modes,
          ...(!current?.agentModeId && turn.currentModeId ? { agentModeId: turn.currentModeId } : {}),
        });
      }
      result = turn;
    } catch (err) {
      result = {
        message: {
          id: `msg-${Date.now()}-e`,
          role: 'assistant',
          parts: [{ type: 'text', text: err instanceof Error ? err.message : String(err) }],
          createdAt: Date.now(),
        },
        success: false,
      };
    } finally {
      leaveToastQuiet();
    }

    if (resolved) this.models.recordOutcome(role, resolved.model, resolved.effort, result.success);
    this.sessions.addMessage(session.id, result.message);

    this.sessions.update(session.id, { status: 'idle' });
    publish(TOPIC.messageDone, { sessionId: session.id, message: result.message });
    this.emitSessions();
    void this.persist();
    return result.message;
  }

  private builtinTurn(
    session: AiSession,
    input: {
      text: string;
      published: SessionAttachment[];
      role: SpecialistRole;
      goal: string;
      projectFolder?: string;
      resolved: ReturnType<ModelRouter['resolve']>;
      signal?: AbortSignal;
    },
  ) {
    const provider = this.providers.resolveProvider(input.resolved.model) ?? this.providers.list()[0];
    if (!provider) throw new Error('No model provider configured. Open AI Settings to add one.');
    const providerId = input.resolved.model.includes('/')
      ? input.resolved.model.slice(0, input.resolved.model.indexOf('/'))
      : '';
    const providerRow = this.providersSettings.providers.find((entry) => entry.id === providerId);
    const hasAttachments = input.published.length > 0 || (session.attachments?.length ?? 0) > 0;
    return {
      sessionId: session.id,
      text: input.text,
      published: input.published,
      role: input.role,
      systemPrompt: systemPromptFor(input.role, input.goal, {
        hasAttachments,
        projectFolder: input.projectFolder,
      }),
      approvalMode: this.approvalMode,
      memoryEnabled: this.memoryEnabled,
      title: session.title,
      attachments: (session.attachments ?? []).map((attachment) => ({
        id: attachment.id,
        name: attachment.name,
        mime: attachment.mime,
        kind: attachment.kind,
      })),
      model: {
        modelId: input.resolved.model,
        provider,
        providerOptions: input.resolved.providerOptions,
        effort: input.resolved.effort,
        baseUrl: providerRow?.baseUrl?.trim() || undefined,
        apiKey: providerRow?.apiKey,
      },
      signal: input.signal,
      onProgress: (update: { text: string; progress?: number }) =>
        publish(TOPIC.modelProgress, { sessionId: session.id, ...update }),
      ask: async () => false,
      promptEnhancers: this.promptEnhancers,
      goal: input.goal,
      projectFolder: input.projectFolder,
    };
  }

  private async resolveProjectFolder(session: AiSession): Promise<string | undefined> {
    const folders = projectFoldersFrom(await workspaceService.getFolders());
    if (session.projectFolder && !folders.some((folder) => folder.name === session.projectFolder)) {
      if (this.lastProjectFolder === session.projectFolder) this.lastProjectFolder = undefined;
      this.sessions.update(session.id, { projectFolder: undefined });
      return effectiveProjectFolder(folders);
    }
    return effectiveProjectFolder(folders, session.projectFolder);
  }

  private applyProvidersSettings(
    settings: ProvidersSettings,
    opts: { persist: boolean; emit: boolean },
  ): void {
    const normalized = normalizeProvidersSettings(settings);
    this.providersSettings = normalized;
    this.providers.clear();
    const externalIds = new Set(this.providers.listExternal().map((p) => p.id));
    for (const entry of normalized.providers) {
      if (!entry.enabled || !entry.id) continue;
      // External plugins own this id (e.g. webllm) — skip OpenAI-compatible wrapper.
      if (externalIds.has(entry.id)) continue;
      const modelIds = parseModelIds(entry.models);
      this.providers.register(
        new OpenAICompatibleProvider({
          id: entry.id,
          baseUrl: entry.baseUrl || 'http://127.0.0.1',
          apiKey: entry.apiKey || undefined,
          defaultModels: modelIds.map((id) => ({ id, name: id })),
        }),
      );
    }
    this.rebuildCatalog();
    if (opts.emit) publish(TOPIC.providersChanged, normalized);
    if (opts.persist) void this.persistProviders();
  }

  private rebuildCatalog(): void {
    this.models.setCatalog(catalogFromSettings(this.providersSettings));
  }

  private requestQuestion(
    req: Omit<ShellPromptRequest, 'requestId'>,
  ): Promise<string | undefined> {
    const requestId = `ask-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    this.sessions.update(req.sessionId, { status: 'waiting_approval' });
    this.emitSessions();
    return new Promise((resolve) => {
      this.questionResolvers.set(requestId, resolve);
      publish(TOPIC.questionAsked, { requestId, ...req });
    });
  }

  private async requestPermission(req: {
    toolName: string;
    args: Record<string, unknown>;
    sessionId: string;
  }): Promise<PermissionAction> {
    const requestId = `perm-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    this.sessions.update(req.sessionId, { status: 'waiting_approval' });
    this.emitSessions();
    return new Promise((resolve) => {
      this.permissionResolvers.set(requestId, resolve);
      publish(TOPIC.permissionAsked, { requestId, ...req });
    });
  }

  private emitSessions(): void {
    const focusedId = this.sessions.focused()?.id ?? null;
    publish(TOPIC.sessionChanged, {
      sessions: this.sessions.list(),
      focusedId,
    });
  }

  /** Write attachment bytes under AI Sessions/<sessionId>/attachments/. */
  private mirrorAttachments(sessionId: string, attachments: SessionAttachment[]): Promise<void> {
    return syncAttachmentsToWorkspace(sessionId, attachments);
  }

  private async hydrateAll(): Promise<void> {
    await loadModelsCatalog().catch(() => undefined);
    await this.hydrateProviders();
    // Re-apply so catalog effort flags use Models.dev metadata.
    this.applyProvidersSettings(this.providersSettings, { persist: false, emit: true });
    await this.hydrate();
    if (!this.sessions.list().length) {
      this.sessions.createSession({
        title: 'Chat',
        agentId: this.lastAgentId,
        projectFolder: this.lastProjectFolder,
      });
    }
    const mostRecent = this.sessions.list()[0];
    if (mostRecent) this.sessions.focus(mostRecent.id);
    this.warmCodingAgent(mostRecent?.agentId ?? this.lastAgentId);
    for (const session of this.sessions.list()) {
      const list = session.attachments ?? [];
      if (list.length) {
        const stamped = list.map((a) => ({ ...a, path: attachmentUri(session.id, a) }));
        if (stamped.some((a, i) => a.path !== list[i]?.path)) {
          this.sessions.update(session.id, { attachments: stamped });
        }
        await this.mirrorAttachments(session.id, stamped).catch(() => undefined);
      }
    }
    this.emitSessions();
  }

  private async hydrateProviders(): Promise<void> {
    try {
      const saved = await loadPersisted<ProvidersSettings>(
        PROVIDERS_PERSIST_KEY,
        PREVIOUS_PROVIDERS_PERSIST_KEY,
      );
      if (!saved?.providers?.length) return;
      this.applyProvidersSettings(saved, { persist: false, emit: true });
    } catch {
      // first run / unavailable persistence
    }
  }

  private async persistProviders(): Promise<void> {
    try {
      await persistenceService.persistObject(PROVIDERS_PERSIST_KEY, this.providersSettings);
    } catch {
      // ignore
    }
  }

  private async hydrate(): Promise<void> {
    try {
      const saved = await loadPersisted<{
        sessions?: ReturnType<SessionRuntime['snapshot']>;
        approvalMode?: ToolApprovalMode;
        memoryEnabled?: boolean;
        modelPolicy?: ModelPolicy;
        lastAgentId?: string;
        lastProjectFolder?: string;
      }>(PERSIST_KEY, PREVIOUS_PERSIST_KEY);
      if (!saved) return;
      if (saved.sessions) this.sessions.loadSnapshot(saved.sessions);
      if (saved.approvalMode && isToolApprovalMode(saved.approvalMode)) {
        this.approvalMode = saved.approvalMode;
      }
      if (typeof saved.memoryEnabled === 'boolean') {
        this.memoryEnabled = saved.memoryEnabled;
      }
      if (typeof saved.lastAgentId === 'string' && saved.lastAgentId) this.lastAgentId = saved.lastAgentId;
      if (typeof saved.lastProjectFolder === 'string') this.lastProjectFolder = saved.lastProjectFolder;
      const policy = normalizeModelPolicy(saved.modelPolicy);
      if (policy) this.policy = policy;
    } catch {
      // first run / unavailable persistence
    }
  }

  private async persist(): Promise<void> {
    try {
      await persistenceService.persistObject(PERSIST_KEY, {
        sessions: this.sessions.snapshot(),
        approvalMode: this.approvalMode,
        memoryEnabled: this.memoryEnabled,
        modelPolicy: this.policy,
        lastAgentId: this.lastAgentId,
        lastProjectFolder: this.lastProjectFolder,
      });
    } catch {
      // ignore persistence failures in constrained environments
    }
  }
}

async function loadPersisted<T>(key: string, previousKey: string): Promise<T | null> {
  const current = (await persistenceService.getObject(key)) as T | null;
  if (current) return current;
  return (await persistenceService.getObject(previousKey)) as T | null;
}

function isToolApprovalMode(value: unknown): value is ToolApprovalMode {
  return value === 'manual' || value === 'auto_safe' || value === 'auto_all';
}

function isOptimizeFor(value: unknown): value is 'cost' | 'balance' | 'intelligence' {
  return value === 'cost' || value === 'balance' || value === 'intelligence';
}

function isEffortOrAuto(value: unknown): value is EffortLevel | 'auto' {
  return (
    value === 'auto' ||
    value === 'none' ||
    value === 'minimal' ||
    value === 'low' ||
    value === 'medium' ||
    value === 'high' ||
    value === 'xhigh' ||
    value === 'max'
  );
}

function normalizeModelPolicy(value: unknown): ModelPolicy | null {
  if (!value || typeof value !== 'object') return null;
  const raw = value as Record<string, unknown>;
  if (raw.mode === 'auto' && isOptimizeFor(raw.optimizeFor)) {
    return { mode: 'auto', optimizeFor: raw.optimizeFor };
  }
  if (raw.mode === 'manual' && typeof raw.model === 'string' && raw.model.trim()) {
    return {
      mode: 'manual',
      model: raw.model.trim(),
      ...(isEffortOrAuto(raw.effort) ? { effort: raw.effort } : {}),
    };
  }
  return null;
}

function sameModelPolicy(a: ModelPolicy, b: ModelPolicy): boolean {
  if (a.mode !== b.mode) return false;
  if (a.mode === 'auto' && b.mode === 'auto') return a.optimizeFor === b.optimizeFor;
  if (a.mode === 'manual' && b.mode === 'manual') {
    return a.model === b.model && (a.effort ?? 'auto') === (b.effort ?? 'auto');
  }
  return false;
}

export const aiRuntime = new AiRuntime();

function isDefaultChatTitle(title: string): boolean {
  const t = title.trim().toLowerCase();
  return !t || t === 'chat' || t === 'new chat' || t === 'new session';
}

function titleFromPrompt(text: string): string {
  const trimmed = text.trim().replace(/\s+/g, ' ');
  if (!trimmed) return 'Chat';
  return trimmed.length <= 42 ? trimmed : `${trimmed.slice(0, 42).trimEnd()}…`;
}

function summarizePrompt(text: string, attachments: PromptAttachment[]): string {
  if (text) return text;
  if (!attachments.length) return '';
  if (attachments.length === 1) return `Attached ${attachments[0]!.name}`;
  return `Attached ${attachments.map((a) => a.name).join(', ')}`;
}
