import { FunctionTool } from '@strands-agents/sdk';
import type { ToolDefinition, ToolRunContext } from '../tools/definition';

/** Turn a docks catalog tool into a Strands FunctionTool. */
export function toFunctionTool(tool: ToolDefinition, ctx: ToolRunContext): FunctionTool {
  return new FunctionTool({
    name: tool.name,
    description: tool.description,
    inputSchema: tool.inputSchema,
    callback: async (input) => {
      const args =
        input && typeof input === 'object' && !Array.isArray(input)
          ? (input as Record<string, unknown>)
          : {};
      return (await tool.run(args, ctx)) as never;
    },
  });
}

export function toFunctionTools(tools: ToolDefinition[], ctx: ToolRunContext): FunctionTool[] {
  return tools.map((tool) => toFunctionTool(tool, ctx));
}
