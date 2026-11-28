import type { ModelStreamEvent } from '@strands-agents/sdk';
import type { MessagePart, TokenUsage } from '../types';

export type TopicMessagePart = { sessionId: string; part: MessagePart };
export type TopicMessageDone = { sessionId: string };
export type TopicSessionChanged = { sessionId: string };

/**
 * Map a Strands model stream delta to a façade `TOPIC.messagePart` payload.
 * Returns null for events that do not update the chat transcript.
 */
export function messagePartFromModelStream(
  sessionId: string,
  event: ModelStreamEvent,
): TopicMessagePart | null {
  if (event.type !== 'modelContentBlockDeltaEvent') return null;
  const delta = event.delta;
  if (delta.type === 'textDelta' && delta.text) {
    return { sessionId, part: { type: 'text', text: delta.text } };
  }
  if (delta.type === 'reasoningContentDelta' && 'text' in delta && delta.text) {
    return { sessionId, part: { type: 'reasoning', text: String(delta.text), status: 'streaming' } };
  }
  return null;
}

/** Pull token counts from a `modelMetadataEvent`, if present. */
export function tokenUsageFromMetadata(event: ModelStreamEvent): TokenUsage | null {
  if (event.type !== 'modelMetadataEvent' || !event.usage) return null;
  const inputTokens = Math.max(0, Math.round(event.usage.inputTokens || 0));
  const outputTokens = Math.max(0, Math.round(event.usage.outputTokens || 0));
  if (!inputTokens && !outputTokens) return null;
  return { inputTokens, outputTokens };
}
