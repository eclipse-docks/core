import type { Message } from '@strands-agents/sdk';
import type { ChatMessage, MessagePart, TokenUsage } from '../types';

function usageFromMessage(message: Message): TokenUsage | undefined {
  const usage = message.metadata?.usage;
  if (!usage) return undefined;
  const inputTokens = Math.max(0, Math.round(usage.inputTokens || 0));
  const outputTokens = Math.max(0, Math.round(usage.outputTokens || 0));
  if (!inputTokens && !outputTokens) return undefined;
  return { inputTokens, outputTokens };
}

function blockText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && 'text' in value) {
    const nested = (value as { text: unknown }).text;
    return typeof nested === 'string' ? nested : '';
  }
  return '';
}

function textOf(message: Message): string {
  return message.content
    .filter((block) => block.type === 'textBlock')
    .map((block) => blockText(block.text))
    .filter(Boolean)
    .join('');
}

function toolPartsFromAssistant(message: Message): MessagePart[] {
  const parts: MessagePart[] = [];
  for (const block of message.content) {
    if (block.type === 'reasoningBlock' && block.text) {
      parts.push({ type: 'reasoning', text: block.text, status: 'done' });
    }
    if (block.type === 'toolUseBlock') {
      parts.push({
        type: 'tool',
        id: block.toolUseId,
        name: block.name,
        args: block.input,
        status: 'done',
      });
    }
  }
  return parts;
}

function toolResultPayload(content: unknown): unknown {
  if (!Array.isArray(content)) return content;
  return content.map((block: unknown) => {
    if (block && typeof block === 'object' && 'type' in block && (block as { type: string }).type === 'textBlock') {
      return { text: blockText((block as unknown as { text: unknown }).text) };
    }
    if (
      block &&
      typeof block === 'object' &&
      'toJSON' in block &&
      typeof (block as { toJSON: () => unknown }).toJSON === 'function'
    ) {
      return (block as { toJSON: () => unknown }).toJSON();
    }
    return block;
  });
}

function applyToolResults(parts: MessagePart[], message: Message): void {
  for (const block of message.content) {
    if (block.type !== 'toolResultBlock') continue;
    const part = parts.find((entry) => entry.type === 'tool' && entry.id === block.toolUseId);
    if (!part || part.type !== 'tool') continue;
    part.status = block.status === 'error' ? 'error' : 'done';
    part.result = toolResultPayload(block.content);
  }
}

/** Project Strands messages into docks chat messages for the UI / `sessions.list()`. */
export function chatMessagesFromAgent(messages: Message[]): ChatMessage[] {
  const out: ChatMessage[] = [];
  let pendingTools: MessagePart[] = [];

  for (const message of messages) {
    if (message.role === 'user') {
      const hasToolResults = message.content.some((block) => block.type === 'toolResultBlock');
      if (hasToolResults) {
        applyToolResults(pendingTools, message);
        continue;
      }
      const text = textOf(message);
      if (!text) continue;
      out.push({
        id: `msg-${out.length}-u`,
        role: 'user',
        parts: [{ type: 'text', text }],
        createdAt: Date.now(),
      });
      continue;
    }

    const tools = toolPartsFromAssistant(message);
    const text = textOf(message);
    const parts: MessagePart[] = [...tools];
    if (text) parts.push({ type: 'text', text });
    if (!parts.length) continue;

    if (tools.length) pendingTools = tools;
    const usage = usageFromMessage(message);
    out.push({
      id: `msg-${out.length}-a`,
      role: 'assistant',
      parts,
      createdAt: Date.now(),
      ...(usage ? { usage } : {}),
    });
  }

  return out;
}

/** Last assistant message after a turn (for TOPIC.messageDone). */
export function lastAssistantMessage(messages: Message[]): ChatMessage | null {
  const projected = chatMessagesFromAgent(messages);
  for (let i = projected.length - 1; i >= 0; i--) {
    if (projected[i]?.role === 'assistant') return projected[i]!;
  }
  return null;
}
