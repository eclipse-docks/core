import { CREATE_PLAN_TOOL } from '../constants';
import type { SpecialistRole } from '../types';

/** Neutral docks tool — Strands sees these only through `tool-adapter.ts`. */
export interface ToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  readOnly: boolean;
  run: (args: Record<string, unknown>, ctx: ToolRunContext) => Promise<unknown>;
}

export interface ToolRunContext {
  sessionId: string;
  role: SpecialistRole;
  /** Connected folder this turn is scoped to. Relative paths resolve under it. */
  projectFolder?: string;
}

/**
 * Plan/explore keep read-only tools; create_plan is plan-only.
 * `shell` stays available in every role — its run() enforces (r) verbs.
 */
export function toolsForRole(tools: ToolDefinition[], role: SpecialistRole): ToolDefinition[] {
  return tools.filter((tool) => {
    if (tool.name === CREATE_PLAN_TOOL) return role === 'plan';
    if (tool.name === 'shell') return true;
    if ((role === 'plan' || role === 'explore') && !tool.readOnly) return false;
    return true;
  });
}

export function readOnlyToolNames(tools: Array<Pick<ToolDefinition, 'name' | 'readOnly'>>): string[] {
  return tools.filter((tool) => tool.readOnly).map((tool) => tool.name);
}
