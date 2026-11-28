import { describe, expect, it } from 'vitest';
import { Message, TextBlock, ToolResultBlock, ToolUseBlock } from '@strands-agents/sdk';
import { chatMessagesFromAgent, lastAssistantMessage } from '../src/runtime/strands/history';

describe('chatMessagesFromAgent', () => {
  it('projects user text, tool use, tool results, and assistant text', () => {
    const messages = [
      new Message({ role: 'user', content: [new TextBlock('list files')] }),
      new Message({
        role: 'assistant',
        content: [
          new ToolUseBlock({ toolUseId: 'c1', name: 'shell', input: { commands: ['ls'] } }),
        ],
      }),
      new Message({
        role: 'user',
        content: [
          new ToolResultBlock({
            toolUseId: 'c1',
            status: 'success',
            content: [new TextBlock('a.txt')],
          }),
        ],
      }),
      new Message({ role: 'assistant', content: [new TextBlock('Found a.txt')] }),
    ];

    const projected = chatMessagesFromAgent(messages);
    expect(projected).toHaveLength(3);
    expect(projected[0]).toMatchObject({
      role: 'user',
      parts: [{ type: 'text', text: 'list files' }],
    });
    expect(projected[1]?.parts[0]).toMatchObject({
      type: 'tool',
      id: 'c1',
      name: 'shell',
      status: 'done',
      result: [{ text: 'a.txt' }],
    });
    expect(projected[2]).toMatchObject({
      role: 'assistant',
      parts: [{ type: 'text', text: 'Found a.txt' }],
    });
    expect(lastAssistantMessage(messages)?.parts).toEqual([{ type: 'text', text: 'Found a.txt' }]);
  });
});
