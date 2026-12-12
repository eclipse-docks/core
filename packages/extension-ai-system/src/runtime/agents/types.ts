import type { Contribution } from '@eclipse-docks/core';

/** Contribution slot for ACP coding agents. Builtin registers here too. */
export const SYSTEM_CODING_AGENTS = 'system.codingAgents';

export const BUILTIN_AGENT_ID = 'builtin';
export const BUILTIN_AGENT_LABEL = 'Builtin';

/**
 * Byte stream the ACP client speaks on.
 * `readable` is agent to client. `writable` is client to agent.
 */
export interface AcpByteStream {
  readable: ReadableStream<Uint8Array>;
  writable: WritableStream<Uint8Array>;
  close(): void | Promise<void>;
}

/** One line of setup status from an agent before its ACP stream is open. */
export interface CodingAgentProgress {
  text: string;
  /** Replace the previous line, for a status that updates in place. */
  replace?: boolean;
}

/** A machine an agent can run in. The agent decides which machines qualify. */
export interface CodingAgentMachineChoice {
  id: string;
  label: string;
  detail?: string;
}

/** Machines offered for the selected agent, plus the one currently chosen. */
export interface CodingAgentMachines {
  selected?: string;
  choices: readonly CodingAgentMachineChoice[];
}

/**
 * The composer model a guest agent should call.
 * `id` is the provider's own model id, with no provider prefix.
 */
export interface CodingAgentModel {
  id: string;
  baseUrl: string;
  apiKey?: string;
}

/** What the client already knows when it opens an agent stream. */
export interface CodingAgentConnectTarget {
  /** Absolute cwd the client sends on session/new. */
  cwd: string;
  signal?: AbortSignal;
  /** Called while the agent is booting or installing, before it speaks ACP. */
  onProgress?(update: CodingAgentProgress): void;
  /** Set when this agent should use the composer model instead of its own default. */
  model?: CodingAgentModel;
}

export interface CodingAgentContribution extends Contribution {
  /** Stable id stored on the chat session. Builtin is `builtin`. */
  id: string;
  detail?: string;
  /** When set, the prompt runs on the host provider. The composer model menu stays available either way. */
  usesHostModel?: boolean;
  /** cwd sent on session/new. Default is the project folder name. */
  cwd?(projectFolder: string): string;
  /** Machines this agent can run in. Absent when the agent does not use one. */
  listMachines?(): CodingAgentMachines | Promise<CodingAgentMachines>;
  /** Remember `id` as the machine used the next time the agent connects. */
  selectMachine?(id: string): void | Promise<void>;
  /** Called when the machine list may have changed. Returns an unsubscribe. */
  watchMachines?(listener: () => void): () => void;
  /**
   * Start any machine or install work before the first prompt.
   * The UI calls this when the agent is selected so the wait is not on the first turn.
   */
  warm?(target?: Pick<CodingAgentConnectTarget, 'signal' | 'onProgress'>): void | Promise<void>;
  connect(target?: CodingAgentConnectTarget): Promise<AcpByteStream>;
}

export function isCodingAgentContribution(value: Contribution): value is CodingAgentContribution {
  if (!value || typeof value !== 'object') return false;
  const agent = value as CodingAgentContribution;
  return typeof agent.id === 'string' && agent.id.length > 0 && typeof agent.connect === 'function';
}
