import { describe, expect, it } from 'vitest';
import {
  formatAttachmentRefForModel,
  toFileRefPart,
  toSessionAttachment,
  userContentFromParts,
} from '../src/runtime/attachments/attachments';
import {
  attachmentUri,
  attachmentWorkspacePath,
  isAiSessionsAttachmentPath,
  toWorkspaceToolPath,
} from '../src/runtime/attachments/attachment-paths';
import { AI_SESSIONS_ROOT_NAME } from '../src/runtime/constants';

describe('AI Sessions attachment paths', () => {
  it('builds workspace paths under AI Sessions', () => {
    expect(attachmentWorkspacePath('sess-1', { id: 'att-1', name: 'New Scene.jpg' })).toBe(
      `${AI_SESSIONS_ROOT_NAME}/sess-1/attachments/att-1-New Scene.jpg`,
    );
    expect(attachmentUri('sess-1', { id: 'att-1', name: 'New Scene.jpg' })).toBe(
      `${AI_SESSIONS_ROOT_NAME}/sess-1/attachments/att-1-New Scene.jpg`,
    );
    expect(
      isAiSessionsAttachmentPath(`${AI_SESSIONS_ROOT_NAME}/sess-1/attachments/att-1-shot.png`),
    ).toBe(true);
    expect(isAiSessionsAttachmentPath(`${AI_SESSIONS_ROOT_NAME}/sess-1/archive/x`)).toBe(false);
  });

  it('remaps legacy in-memory:// URIs onto AI Sessions attachment paths', () => {
    expect(toWorkspaceToolPath('in-memory://sess-1/shot.png')).toBe(
      `${AI_SESSIONS_ROOT_NAME}/sess-1/attachments/shot.png`,
    );
    expect(toWorkspaceToolPath('in-memory/sess-1/shot.png')).toBe(
      `${AI_SESSIONS_ROOT_NAME}/sess-1/attachments/shot.png`,
    );
    expect(toWorkspaceToolPath('in-memory://')).toBe(AI_SESSIONS_ROOT_NAME);
  });

  it('publishes workspace_read hints with AI Sessions paths', () => {
    const stored = toSessionAttachment({
      name: 'dash.png',
      kind: 'image',
      dataUrl: 'data:image/png;base64,aa',
    });
    const withPath = { ...stored, path: attachmentUri('sess-9', stored) };
    const ref = toFileRefPart(withPath);
    expect(ref.path?.startsWith(`${AI_SESSIONS_ROOT_NAME}/`)).toBe(true);
    const line = formatAttachmentRefForModel(ref);
    expect(line).toContain('shell cat');
    expect(line).toContain(ref.path!);

    const content = userContentFromParts([{ type: 'text', text: 'replicate' }, ref]);
    expect(content as string).toContain(`shell cat path="${AI_SESSIONS_ROOT_NAME}/`);
  });
});
