import { describe, expect, it } from 'vitest';
import { buildInvokeContent, visionImageBlock } from '../src/runtime/strands/invoke-content';
import type { SessionAttachment } from '../src/runtime/types';

const pngDataUrl = `data:image/png;base64,${btoa(String.fromCharCode(1, 2, 3))}`;

function imageAttachment(overrides: Partial<SessionAttachment> = {}): SessionAttachment {
  return {
    id: 'att-1',
    name: 'shot.png',
    path: 'AI Sessions/sess/attachments/att-1-shot.png',
    kind: 'image',
    mime: 'image/png',
    dataUrl: pngDataUrl,
    createdAt: 1,
    ...overrides,
  };
}

describe('buildInvokeContent', () => {
  it('includes attachment catalog text and vision image blocks', () => {
    const blocks = buildInvokeContent('what is this?', [imageAttachment()]);
    expect(blocks).toHaveLength(2);
    expect(blocks[0]).toMatchObject({ type: 'textBlock' });
    expect(String((blocks[0] as { text: string }).text)).toContain('[Attachment published:');
    expect(String((blocks[0] as { text: string }).text)).toContain('what is this?');
    expect(blocks[1]).toMatchObject({ type: 'imageBlock', format: 'png' });
  });

  it('falls back to a space when prompt and attachments are empty', () => {
    const blocks = buildInvokeContent('', []);
    expect(blocks).toHaveLength(1);
    expect(blocks[0]).toMatchObject({ type: 'textBlock', text: ' ' });
  });

  it('skips svg for vision but keeps catalog text', () => {
    const svg = imageAttachment({
      name: 'logo.svg',
      path: 'AI Sessions/sess/attachments/att-1-logo.svg',
      mime: 'image/svg+xml',
      text: '<svg></svg>',
      dataUrl: undefined,
    });
    expect(visionImageBlock(svg)).toBeNull();
    const blocks = buildInvokeContent('check', [svg]);
    expect(blocks).toHaveLength(1);
    expect(String((blocks[0] as { text: string }).text)).toContain('logo.svg');
  });
});
