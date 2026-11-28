import {
  Model,
  ModelError,
  type BaseModelConfig,
  type ContentBlock,
  type ImageBlock,
  type Message,
  type ModelStreamEvent,
  type StreamOptions,
  type SystemPrompt,
  type ToolResultBlock,
  type ToolResultContent,
  type ToolSpec,
  type ToolUseBlock,
} from '@strands-agents/sdk';
import { bytesToBase64 } from '../attachments/attachments';
import type {
  ModelProvider,
  ProviderChatMessage,
  ProviderContentPart,
  ProviderToolDefinition,
  StreamChunk,
} from '../models/types';

export interface DocksModelConfig extends BaseModelConfig {
  modelId: string;
  providerOptions?: Record<string, unknown>;
}

/** Model load status, which the Strands stream has no event for. */
export type ProgressListener = (update: { text: string; progress?: number }) => void;

/** Runs a docks {@link ModelProvider} (WebLLM, `registerExternalProvider`) as a Strands model. */
export class DocksModel extends Model<DocksModelConfig> {
  constructor(
    private readonly provider: ModelProvider,
    private config: DocksModelConfig,
    private readonly onProgress?: ProgressListener,
  ) {
    super();
  }

  updateConfig(config: Partial<DocksModelConfig>): void {
    this.config = { ...this.config, ...config };
  }

  getConfig(): DocksModelConfig {
    return this.config;
  }

  async *stream(messages: Message[], options: StreamOptions = {}): AsyncIterable<ModelStreamEvent> {
    const chunks = this.provider.stream({
      model: this.config.modelId,
      messages: toProviderMessages(messages, options.systemPrompt),
      tools: options.toolSpecs?.length ? options.toolSpecs.map(toToolDefinition) : undefined,
      providerOptions: this.config.providerOptions,
      signal: options.cancelSignal,
    });
    yield* toModelStreamEvents(chunks, this.onProgress);
  }
}

export function toToolDefinition(spec: ToolSpec): ProviderToolDefinition {
  return { name: spec.name, description: spec.description, parameters: spec.inputSchema as Record<string, unknown> };
}

export function toProviderMessages(messages: Message[], systemPrompt?: SystemPrompt): ProviderChatMessage[] {
  const system = typeof systemPrompt === 'string' ? systemPrompt : textOf(systemPrompt ?? []);
  return [
    ...(system ? [{ role: 'system' as const, content: system }] : []),
    ...messages.flatMap((message) =>
      message.role === 'assistant' ? [assistantMessage(message.content)] : userMessages(message.content),
    ),
  ];
}

/**
 * Text deltas and reasoning stream live. Providers report each tool call cumulatively, so a call is
 * emitted whole once the provider finishes.
 */
export async function* toModelStreamEvents(
  chunks: AsyncIterable<StreamChunk>,
  onProgress?: ProgressListener,
): AsyncGenerator<ModelStreamEvent> {
  const toolCalls = new Map<string, NonNullable<StreamChunk['toolCall']>>();
  const usage = { inputTokens: 0, outputTokens: 0 };
  let openBlock: 'text' | 'reasoning' | undefined;

  yield { type: 'modelMessageStartEvent', role: 'assistant' };
  for await (const chunk of chunks) {
    if (chunk.type === 'error') throw new ModelError(chunk.error || 'The model provider failed');
    if (chunk.type === 'progress' && chunk.text) onProgress?.({ text: chunk.text, progress: chunk.progress });
    if (chunk.type === 'tool_call_delta' && chunk.toolCall) toolCalls.set(chunk.toolCall.id, chunk.toolCall);
    if (chunk.type === 'usage' && chunk.usage) {
      usage.inputTokens += chunk.usage.inputTokens;
      usage.outputTokens += chunk.usage.outputTokens;
    }
    if ((chunk.type !== 'text' && chunk.type !== 'reasoning') || !chunk.text) continue;
    if (openBlock !== chunk.type) {
      if (openBlock) yield { type: 'modelContentBlockStopEvent' };
      yield { type: 'modelContentBlockStartEvent' };
      openBlock = chunk.type;
    }
    yield {
      type: 'modelContentBlockDeltaEvent',
      delta: chunk.type === 'text' ? { type: 'textDelta', text: chunk.text } : { type: 'reasoningContentDelta', text: chunk.text },
    };
  }
  if (openBlock) yield { type: 'modelContentBlockStopEvent' };

  for (const call of toolCalls.values()) {
    yield { type: 'modelContentBlockStartEvent', start: { type: 'toolUseStart', name: call.name, toolUseId: call.id } };
    yield { type: 'modelContentBlockDeltaEvent', delta: { type: 'toolUseInputDelta', input: call.arguments || '{}' } };
    yield { type: 'modelContentBlockStopEvent' };
  }
  yield { type: 'modelMessageStopEvent', stopReason: toolCalls.size ? 'toolUse' : 'endTurn' };
  if (usage.inputTokens || usage.outputTokens) {
    yield { type: 'modelMetadataEvent', usage: { ...usage, totalTokens: usage.inputTokens + usage.outputTokens } };
  }
}

function assistantMessage(blocks: ContentBlock[]): ProviderChatMessage {
  const toolCalls = blocks
    .filter((block): block is ToolUseBlock => block.type === 'toolUseBlock')
    .map((block) => ({ id: block.toolUseId, name: block.name, arguments: JSON.stringify(block.input ?? {}) }));
  return { role: 'assistant', content: textOf(blocks), ...(toolCalls.length ? { toolCalls } : {}) };
}

/** Tool results go first as `tool` messages; their images follow in one user message, which chat APIs require. */
function userMessages(blocks: ContentBlock[]): ProviderChatMessage[] {
  const results = blocks.filter((block): block is ToolResultBlock => block.type === 'toolResultBlock');
  const toolMessages = results.map((result): ProviderChatMessage => ({
    role: 'tool',
    toolCallId: result.toolUseId,
    content: textOf(result.content),
  }));
  const parts = [
    ...blocks.flatMap(contentPart),
    ...results.flatMap((result) => result.content.flatMap((block) => (block.type === 'imageBlock' ? contentPart(block) : []))),
  ];
  if (!parts.length) return toolMessages;
  const content = parts.every((part) => part.type === 'text') ? parts.map((part) => part.text).join('\n') : parts;
  return [...toolMessages, { role: 'user', content }];
}

function contentPart(block: ContentBlock | ToolResultContent): ProviderContentPart[] {
  if (block.type === 'textBlock') return [{ type: 'text', text: block.text }];
  if (block.type !== 'imageBlock') return [];
  const url = imageUrl(block);
  return url ? [{ type: 'image_url', image_url: { url } }] : [];
}

function imageUrl(block: ImageBlock): string | undefined {
  if (block.source.type === 'imageSourceUrl') return block.source.url;
  if (block.source.type === 'imageSourceBytes') return `data:image/${block.format};base64,${bytesToBase64(block.source.bytes)}`;
  return undefined;
}

function textOf(blocks: ReadonlyArray<ContentBlock | ToolResultContent>): string {
  return blocks
    .flatMap((block) => {
      if (block.type === 'textBlock') return [block.text];
      if (block.type === 'jsonBlock') return [JSON.stringify(block.json)];
      return [];
    })
    .join('\n');
}
