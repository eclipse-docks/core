import { describe, expect, it } from 'vitest';
import { toFunctionTool } from '../src/runtime/strands/tool-adapter';
import type { ToolDefinition } from '../src/runtime/tools/definition';

describe('toFunctionTool', () => {
  it('wraps a catalog tool as a Strands FunctionTool', async () => {
    const tool: ToolDefinition = {
      name: 'echo',
      description: 'Echo args',
      inputSchema: {
        type: 'object',
        properties: { text: { type: 'string' } },
        required: ['text'],
      },
      readOnly: true,
      run: async (args, ctx) => ({ text: args.text, sessionId: ctx.sessionId, role: ctx.role }),
    };

    const fn = toFunctionTool(tool, { sessionId: 's1', role: 'build' });
    expect(fn.name).toBe('echo');
    expect(fn.description).toBe('Echo args');
    expect(fn.toolSpec.inputSchema).toMatchObject({
      type: 'object',
      properties: { text: { type: 'string' } },
    });

    const result = await fn.invoke({ text: 'hi' });
    expect(result).toEqual({ text: 'hi', sessionId: 's1', role: 'build' });
  });
});
