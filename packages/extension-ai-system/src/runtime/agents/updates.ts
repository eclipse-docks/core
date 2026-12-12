import type { SessionUpdate, ToolCallStatus } from '@agentclientprotocol/sdk';
import type { ChatMessage, MessagePart } from '../types';

const TOOL_STATUS: Record<ToolCallStatus, Extract<MessagePart, { type: 'tool' }>['status']> = {
  pending: 'preparing',
  in_progress: 'running',
  completed: 'done',
  failed: 'error',
};

export function mergeMessagePart(parts: MessagePart[], part: MessagePart): MessagePart[] {
  const next = [...parts];
  const last = next[next.length - 1];
  if (part.type === 'text' && last?.type === 'text') {
    next[next.length - 1] = { ...last, text: last.text + part.text };
    return next;
  }
  if (part.type === 'reasoning' && last?.type === 'reasoning') {
    next[next.length - 1] = { ...last, text: last.text + part.text, status: part.status };
    return next;
  }
  if (part.type === 'tool') {
    const index = next.findIndex((entry) => entry.type === 'tool' && entry.id === part.id);
    if (index >= 0) {
      next[index] = part;
      return next;
    }
  }
  next.push(part);
  return next;
}

export function messageFromParts(parts: MessagePart[], stopReason: string): ChatMessage {
  const text = stopReason === 'cancelled' ? 'Cancelled.' : '(no response)';
  return {
    id: `msg-${Date.now()}-a`,
    role: 'assistant',
    parts: parts.length ? parts : [{ type: 'text', text }],
    createdAt: Date.now(),
  };
}

export function assistantTextMessage(text: string): ChatMessage {
  return {
    id: `msg-${Date.now()}-a`,
    role: 'assistant',
    parts: [{ type: 'text', text }],
    createdAt: Date.now(),
  };
}

/** Prefer the part the in-process agent attached; otherwise map the ACP update. */
export function messagePartFromUpdate(update: SessionUpdate): MessagePart | null {
  const attached = update._meta?.docksPart;
  if (isMessagePart(attached)) return attached;
  if (update.sessionUpdate === 'agent_message_chunk') {
    const text = textContent(update.content);
    return text == null ? null : { type: 'text', text };
  }
  if (update.sessionUpdate === 'agent_thought_chunk') {
    const text = textContent(update.content);
    return text == null ? null : { type: 'reasoning', text, status: 'streaming' };
  }
  if (update.sessionUpdate === 'tool_call' || update.sessionUpdate === 'tool_call_update') {
    const status = update.status ? TOOL_STATUS[update.status] : 'running';
    return {
      type: 'tool',
      id: update.toolCallId,
      name: update.name || update.title || 'tool',
      ...(update.rawInput !== undefined ? { args: update.rawInput } : {}),
      ...(update.rawOutput !== undefined ? { result: update.rawOutput } : {}),
      status,
    };
  }
  return null;
}

function textContent(content: { type?: string; text?: string }): string | null {
  if (content.type !== 'text' || typeof content.text !== 'string') return null;
  return content.text;
}

function isMessagePart(value: unknown): value is MessagePart {
  if (!value || typeof value !== 'object') return false;
  const type = (value as { type?: unknown }).type;
  return type === 'text' || type === 'file' || type === 'reasoning' || type === 'tool' || type === 'step';
}
