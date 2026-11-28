import { FunctionTool, JsonBlock } from '@strands-agents/sdk';
import {
  IMAGE_PRESENT_KEY,
  stripAttachmentToolOutput,
} from '../attachments/attachments';
import type { ToolDefinition, ToolRunContext } from '../tools/definition';
import { visionImageBlock } from './invoke-content';

/** Convert docks tool output into Strands content (JSON + optional vision image). */
export function wrapToolOutput(output: unknown): unknown {
  if (!output || typeof output !== 'object') return output;
  const record = output as Record<string, unknown>;
  if (record[IMAGE_PRESENT_KEY] !== true || typeof record.dataUrl !== 'string') return output;

  const image = visionImageBlock({
    id: String(record.id ?? 'image'),
    name: String(record.name ?? 'image'),
    kind: 'image',
    mime: typeof record.mime === 'string' ? record.mime : undefined,
    dataUrl: record.dataUrl,
    createdAt: 0,
  });
  const stripped = stripAttachmentToolOutput(output);
  if (!image) return stripped;
  return [new JsonBlock({ json: stripped as never }), image];
}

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
      return wrapToolOutput(await tool.run(args, ctx)) as never;
    },
  });
}

export function toFunctionTools(tools: ToolDefinition[], ctx: ToolRunContext): FunctionTool[] {
  return tools.map((tool) => toFunctionTool(tool, ctx));
}
