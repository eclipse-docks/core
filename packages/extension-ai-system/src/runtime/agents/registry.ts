import { contributionRegistry } from '@eclipse-docks/core';
import {
  BUILTIN_AGENT_ID,
  SYSTEM_CODING_AGENTS,
  isCodingAgentContribution,
  type CodingAgentContribution,
} from './types';

export function listCodingAgents(): CodingAgentContribution[] {
  return contributionRegistry
    .getContributions(SYSTEM_CODING_AGENTS)
    .filter(isCodingAgentContribution)
    .sort((a, b) => (a.ranking ?? 0) - (b.ranking ?? 0) || a.label.localeCompare(b.label));
}

/** Missing and unknown ids fall back to Builtin. */
export function resolveCodingAgent(id: string | undefined): CodingAgentContribution {
  const agents = listCodingAgents();
  const found = id ? agents.find((agent) => agent.id === id) : undefined;
  if (found) return found;
  const builtin = agents.find((agent) => agent.id === BUILTIN_AGENT_ID);
  if (builtin) return builtin;
  throw new Error('No coding agent is registered');
}
