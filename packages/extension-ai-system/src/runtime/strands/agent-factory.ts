import { Agent, MemoryManager, type Model, type Plugin } from '@strands-agents/sdk';
import { ContextManager } from '@strands-agents/sdk/context-manager';
import { OpenAIModel } from '@strands-agents/sdk/models/openai';
import { HumanInTheLoop } from '@strands-agents/sdk/vended-interventions/hitl';
import { ContextInjector } from '@strands-agents/sdk/vended-plugins/context-injector';
import { AgentSkills } from '@strands-agents/sdk/vended-plugins/skills';
import { aiSessionsRoot } from '../ai-sessions-root';
import { listMemoryContributions } from '../memory/memory-types';
import { openAiModelParams } from '../models/openai-model-params';
import type { ModelProvider } from '../models/types';
import type { SystemPromptEnhancer } from '../specialists';
import { buildToolCatalog } from '../tools/catalog';
import type { EffortLevel, SpecialistRole, ToolApprovalMode } from '../types';
import { hitlConfigFor, type HitlAsk } from './approval-policy';
import { DocksModel, type ProgressListener } from './docks-model';
import { DirectoryStorage } from './idb-storage';
import { memoryStoresFromContributions } from './memory-stores';
import { skillsFromContributions } from './skills-from-contributions';
import { toFunctionTools } from './tool-adapter';

/** Fixed agent id so archive keys stay valid across reload and fork. */
export const CHAT_AGENT_ID = 'docks';

export interface CreateChatAgentOptions {
  sessionId: string;
  role: SpecialistRole;
  systemPrompt: string;
  approvalMode: ToolApprovalMode;
  ask: HitlAsk;
  /** Prefer OpenAIModel when baseUrl is set; otherwise wrap provider with DocksModel. */
  model: {
    modelId: string;
    provider: ModelProvider;
    providerOptions?: Record<string, unknown>;
    /** Desired effort before chat/tools remapping (Responses keeps a real value). */
    effort?: EffortLevel;
    baseUrl?: string;
    apiKey?: string;
  };
  onProgress?: ProgressListener;
  /** Prompt enhancers reimplemented as ContextInjector (everyTurn). */
  promptEnhancers?: SystemPromptEnhancer[];
  goal?: string;
  /** When true, attach MemoryManager with search/add tools and injection. Default off. */
  memoryEnabled?: boolean;
  /** Connected folder tool paths and the shell cwd are scoped to. */
  projectFolder?: string;
}

function resolveModel(options: CreateChatAgentOptions): Model {
  const bareId = options.model.modelId.includes('/')
    ? options.model.modelId.slice(options.model.modelId.indexOf('/') + 1)
    : options.model.modelId;
  const baseUrl = options.model.baseUrl?.trim();
  if (baseUrl) {
    const api = /api\.openai\.com/i.test(baseUrl) ? 'responses' : 'chat';
    return new OpenAIModel({
      api,
      modelId: bareId,
      apiKey: options.model.apiKey,
      // Docks is a browser app; settings already store the key in the client profile.
      clientConfig: { baseURL: baseUrl, dangerouslyAllowBrowser: true },
      params: openAiModelParams({
        api,
        effort: options.model.effort,
        providerOptions: options.model.providerOptions,
        hasTools: true,
      }),
    });
  }
  return new DocksModel(
    options.model.provider,
    { modelId: options.model.modelId, providerOptions: options.model.providerOptions },
    options.onProgress,
  );
}

async function buildPlugins(options: CreateChatAgentOptions): Promise<Plugin[]> {
  const plugins: Plugin[] = [];
  const enhancers = options.promptEnhancers ?? [];
  if (enhancers.length) {
    plugins.push(
      new ContextInjector({
        name: 'docks:system-prompt-enhancers',
        trigger: 'everyTurn',
        renderContent: async () => {
          let text = '';
          for (const enhance of enhancers) {
            text = await enhance(text, {
              role: options.role,
              goal: options.goal ?? '',
              sessionId: options.sessionId,
            });
          }
          const trimmed = text.trim();
          return trimmed || undefined;
        },
      }),
    );
  }

  const skills = await skillsFromContributions();
  if (skills.length) {
    plugins.push(new AgentSkills({ skills, strict: false }));
  }

  return plugins;
}

function buildMemoryManager(): MemoryManager | undefined {
  const stores = memoryStoresFromContributions(listMemoryContributions());
  if (!stores.length) return undefined;
  return new MemoryManager({
    stores,
    // Opt in to writes so the agent can persist notes when the user asks to remember something.
    addToolConfig: true,
  });
}

/** Build a Strands Agent for one chat session. */
export async function createChatAgent(options: CreateChatAgentOptions): Promise<Agent> {
  const catalog = buildToolCatalog(options.role);
  const tools = toFunctionTools(catalog, {
    sessionId: options.sessionId,
    role: options.role,
    projectFolder: options.projectFolder,
  });
  const archive = new DirectoryStorage(aiSessionsRoot, `${options.sessionId}/archive`);
  const plugins = await buildPlugins(options);
  const memoryManager = options.memoryEnabled ? buildMemoryManager() : undefined;

  return new Agent({
    id: CHAT_AGENT_ID,
    printer: false,
    model: resolveModel(options),
    systemPrompt: options.systemPrompt,
    tools,
    interventions: [new HumanInTheLoop(hitlConfigFor(options.approvalMode, catalog, options.ask))],
    // Default strategies match the `auto` preset; archive stays on the chat Storage view.
    contextManager: new ContextManager({ archive: { storage: archive } }),
    plugins,
    ...(memoryManager ? { memoryManager } : {}),
  });
}

/** Command tool names currently registered on an agent (excludes retrieve_context etc.). */
export function commandToolNames(role: SpecialistRole): string[] {
  return buildToolCatalog(role)
    .map((tool) => tool.name)
    .filter((name) => name !== 'fetch' && name !== 'create_plan');
}
