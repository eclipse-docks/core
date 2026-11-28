import type { HumanInTheLoopConfig } from '@strands-agents/sdk/vended-interventions/hitl';
import type { ToolDefinition } from '../tools/definition';
import { readOnlyToolNames } from '../tools/definition';
import type { ToolApprovalMode } from '../types';

export type HitlAsk = NonNullable<HumanInTheLoopConfig['ask']>;

/**
 * Map docks approval modes to Strands HumanInTheLoop options.
 * - auto_all: every tool allowed
 * - manual: every tool asks
 * - auto_safe: read-only tools allowed; classifier decides the rest
 */
export function hitlConfigFor(
  mode: ToolApprovalMode,
  catalog: Array<Pick<ToolDefinition, 'name' | 'readOnly'>>,
  ask: HitlAsk,
): HumanInTheLoopConfig {
  if (mode === 'auto_all') {
    return { allowedTools: ['*'], ask };
  }
  if (mode === 'manual') {
    return { ask };
  }
  return {
    allowedTools: readOnlyToolNames(catalog),
    classifier: true,
    ask,
  };
}
