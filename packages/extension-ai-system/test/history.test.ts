import { describe, expect, it } from 'vitest';
import { Message, TextBlock, ToolResultBlock, ToolUseBlock } from '@strands-agents/sdk';
import { chatMessagesFromAgent, lastAssistantMessage } from '../src/runtime/strands/history';

describe('chatMessagesFromAgent', () => {
  it('merges tool rounds and the final reply into one expandable assistant message', () => {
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
    expect(projected).toHaveLength(2);
    expect(projected[0]).toMatchObject({
      role: 'user',
      parts: [{ type: 'text', text: 'list files' }],
    });
    expect(projected[1]?.parts).toEqual([
      {
        type: 'tool',
        id: 'c1',
        name: 'shell',
        args: { commands: ['ls'] },
        status: 'done',
        result: [{ text: 'a.txt' }],
      },
      { type: 'text', text: 'Found a.txt' },
    ]);
    expect(lastAssistantMessage(messages)?.parts).toEqual(projected[1]?.parts);
  });

  it('keeps successive user turns as separate assistant messages', () => {
    const messages = [
      new Message({ role: 'user', content: [new TextBlock('hi')] }),
      new Message({ role: 'assistant', content: [new TextBlock('hello')] }),
      new Message({ role: 'user', content: [new TextBlock('bye')] }),
      new Message({ role: 'assistant', content: [new TextBlock('later')] }),
    ];

    const projected = chatMessagesFromAgent(messages);
    expect(projected).toHaveLength(4);
    expect(projected.map((m) => m.role)).toEqual(['user', 'assistant', 'user', 'assistant']);
  });
});
