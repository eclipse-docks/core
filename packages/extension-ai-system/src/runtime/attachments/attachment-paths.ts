import { AI_SESSIONS_ATTACHMENTS_DIR, AI_SESSIONS_ROOT_NAME } from '../constants';
import type { SessionAttachment } from '../types';

/** Legacy URI scheme — still accepted when rewriting old history refs. */
export const IN_MEMORY_URI_SCHEME = 'in-memory://';

/** @deprecated Prefer {@link AI_SESSIONS_ROOT_NAME}; kept for path helpers that accept legacy refs. */
export const IN_MEMORY_ROOT_NAME = 'in-memory';

/** Sanitize a single path segment (no slashes). Prefer id-prefixed names for uniqueness. */
export function safeAttachmentFileName(name: string, id: string): string {
  const base = (name || 'attachment').replace(/[/\\]/g, '_').trim() || 'attachment';
  return `${id}-${base}`;
}

/** Relative storage key under a session folder (`attachments/<id>-<name>`). */
export function attachmentStorageKey(stored: Pick<SessionAttachment, 'id' | 'name'>): string {
  return `${AI_SESSIONS_ATTACHMENTS_DIR}/${safeAttachmentFileName(stored.name, stored.id)}`;
}

/** Workspace path used by shell / workspace tools. */
export function attachmentWorkspacePath(
  sessionId: string,
  stored: Pick<SessionAttachment, 'id' | 'name'>,
): string {
  return `${AI_SESSIONS_ROOT_NAME}/${sessionId}/${attachmentStorageKey(stored)}`;
}

/** Stored on the session / history file part (same as the workspace path). */
export function attachmentUri(
  sessionId: string,
  stored: Pick<SessionAttachment, 'id' | 'name'>,
): string {
  return attachmentWorkspacePath(sessionId, stored);
}

/** True for `AI Sessions/<sessionId>/attachments/…` (tool-readable session files). */
export function isAiSessionsAttachmentPath(path: string): boolean {
  const parts = path.split('/').filter(Boolean);
  return (
    parts[0] === AI_SESSIONS_ROOT_NAME &&
    parts.length >= 4 &&
    parts[2] === AI_SESSIONS_ATTACHMENTS_DIR
  );
}

/**
 * Normalize attachment refs to composite workspace paths.
 * Accepts legacy `in-memory://…` URIs and remaps them onto AI Sessions when they look like session files.
 */
export function toWorkspaceToolPath(path: string): string {
  const trimmed = path.trim();
  const lower = trimmed.toLowerCase();

  if (lower.startsWith(IN_MEMORY_URI_SCHEME)) {
    const rest = trimmed.slice(IN_MEMORY_URI_SCHEME.length).replace(/^\/+/, '');
    if (!rest) return AI_SESSIONS_ROOT_NAME;
    return remapLegacyInMemoryPath(`${IN_MEMORY_ROOT_NAME}/${rest}`);
  }

  if (lower === 'in-memory:' || lower === IN_MEMORY_ROOT_NAME) {
    return AI_SESSIONS_ROOT_NAME;
  }

  if (lower.startsWith(`${IN_MEMORY_ROOT_NAME}/`)) {
    return remapLegacyInMemoryPath(trimmed);
  }

  return trimmed;
}

/** `in-memory/<sessionId>/<file>` → `AI Sessions/<sessionId>/attachments/<file>`. */
function remapLegacyInMemoryPath(path: string): string {
  const parts = path.split('/').filter(Boolean);
  if (parts[0] !== IN_MEMORY_ROOT_NAME || parts.length < 2) return path;
  const sessionId = parts[1]!;
  const fileName = parts.slice(2).join('/') || '';
  if (!fileName) return `${AI_SESSIONS_ROOT_NAME}/${sessionId}/${AI_SESSIONS_ATTACHMENTS_DIR}`;
  if (parts[2] === AI_SESSIONS_ATTACHMENTS_DIR) {
    return `${AI_SESSIONS_ROOT_NAME}/${parts.slice(1).join('/')}`;
  }
  return `${AI_SESSIONS_ROOT_NAME}/${sessionId}/${AI_SESSIONS_ATTACHMENTS_DIR}/${fileName}`;
}
