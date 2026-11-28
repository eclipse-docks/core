import type { SessionAttachment } from '../types';
import { chatSessionStore } from '../strands/chat-session-store';
import { attachmentFilePayload } from './attachments';
import { attachmentWorkspacePath } from './attachment-paths';

export {
  AI_SESSIONS_ROOT_NAME,
  AI_SESSIONS_ATTACHMENTS_DIR,
} from '../constants';

export {
  IN_MEMORY_ROOT_NAME,
  IN_MEMORY_URI_SCHEME,
  attachmentStorageKey,
  attachmentUri,
  attachmentWorkspacePath,
  isAiSessionsAttachmentPath,
  safeAttachmentFileName,
  toWorkspaceToolPath,
} from './attachment-paths';

/** Persist attachment bytes under `AI Sessions/<sessionId>/attachments/`. */
export async function syncAttachmentToWorkspace(
  sessionId: string,
  stored: SessionAttachment,
): Promise<string> {
  const { bytes, mime } = attachmentFilePayload(stored);
  await chatSessionStore.writeAttachment(sessionId, stored, bytes, mime);
  return attachmentWorkspacePath(sessionId, stored);
}

export async function syncAttachmentsToWorkspace(
  sessionId: string,
  attachments: SessionAttachment[],
): Promise<void> {
  for (const attachment of attachments) {
    await syncAttachmentToWorkspace(sessionId, attachment);
  }
}

export async function removeAttachmentFromWorkspace(
  sessionId: string,
  stored: Pick<SessionAttachment, 'id' | 'name'>,
): Promise<void> {
  await chatSessionStore.deleteAttachment(sessionId, stored);
}
