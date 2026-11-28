import { describe, expect, it } from 'vitest';
import { CREATE_PLAN_TOOL } from '../src/runtime/constants';
import { toolsForRole, type ToolDefinition } from '../src/runtime/tools/definition';

function tool(
  partial: Pick<ToolDefinition, 'name' | 'readOnly'> & Partial<ToolDefinition>,
): ToolDefinition {
  return {
    description: partial.name,
    inputSchema: { type: 'object', properties: {} },
    run: async () => null,
    ...partial,
  };
}

describe('toolsForRole', () => {
  const catalog = [
    tool({ name: 'fetch', readOnly: true }),
    tool({ name: CREATE_PLAN_TOOL, readOnly: false }),
    tool({ name: 'shell', readOnly: false }),
    tool({ name: 'delete_thing', readOnly: false }),
  ];

  it('includes fetch for every role and create_plan only for plan', () => {
    expect(toolsForRole(catalog, 'build').map((t) => t.name)).toEqual([
      'fetch',
      'shell',
      'delete_thing',
    ]);
    expect(toolsForRole(catalog, 'plan').map((t) => t.name)).toEqual([
      'fetch',
      CREATE_PLAN_TOOL,
      'shell',
    ]);
    expect(toolsForRole(catalog, 'explore').map((t) => t.name)).toEqual(['fetch', 'shell']);
  });

  it('keeps shell in plan/explore while dropping other mutating tools', () => {
    expect(toolsForRole(catalog, 'explore').map((t) => t.name)).toEqual(['fetch', 'shell']);
  });
});
