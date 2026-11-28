import type { SpecialistRole } from '../types';
import { buildCommandTools } from './command-tools';
import { createPlanTool } from './create-plan-tool';
import { type ToolDefinition, toolsForRole } from './definition';
import { fetchTool } from './fetch-tool';

const STATIC_TOOLS: ToolDefinition[] = [fetchTool, createPlanTool];

/** Full tool catalog for a specialist role (static builtins + live command tools). */
export function buildToolCatalog(role: SpecialistRole): ToolDefinition[] {
  return toolsForRole([...STATIC_TOOLS, ...buildCommandTools()], role);
}

export { STATIC_TOOLS };
