import {
  IN_MEMORY_ROOT_NAME,
  isAiSessionsAttachmentPath,
} from '../attachments/attachment-paths';
import { AI_SESSIONS_FOLDER_TYPE } from '../constants';

export type QualifyPathResult =
  | { ok: true; path: string; resolvedFrom?: string }
  | { ok: false; error: string };

export type RootQualificationDecision =
  | { action: 'keep' }
  | { action: 'prefix'; root: string }
  | { action: 'pick' }
  | { action: 'error'; error: string };

export function isInMemoryToolPath(path: string): boolean {
  return path === IN_MEMORY_ROOT_NAME || path.startsWith(`${IN_MEMORY_ROOT_NAME}/`);
}

export { isAiSessionsAttachmentPath };

export function isWorkspaceRootPath(path: string): boolean {
  const trimmed = path.trim();
  return !trimmed || trimmed === '.' || trimmed === '/';
}

/** First path segment — composite roots are keyed by this name. */
export function firstPathSegment(path: string): string {
  return path.split('/').filter(Boolean)[0] ?? '';
}

export function pathHasKnownRoot(path: string, rootNames: Iterable<string>): boolean {
  const first = firstPathSegment(path);
  if (!first) return false;
  const roots = rootNames instanceof Set ? rootNames : new Set(rootNames);
  return roots.has(first);
}

/** Tools never resolve paths into the AI session store, so the model cannot read or edit transcripts. */
export function splitToolFolders<T extends { name: string; type: string }>(
  folders: T[],
): { visible: T[]; hiddenRoots: string[] } {
  const hidden = (folder: T) => folder.type === AI_SESSIONS_FOLDER_TYPE;
  return {
    visible: folders.filter((folder) => !hidden(folder)),
    hiddenRoots: folders.filter(hidden).map((folder) => folder.name),
  };
}

export function joinUnderRoot(rootPath: string, relativePath: string): string {
  const root = rootPath.replace(/\/+$/, '');
  const relative = relativePath.replace(/^\/+/, '');
  if (!root) return relative;
  if (!relative) return root;
  return `${root}/${relative}`;
}

/**
 * Decide how to qualify a workspace tool path that is missing a connected-root prefix.
 */
export function decideRootQualification(
  path: string,
  durableRoots: string[],
  mode: 'write' | 'read',
): RootQualificationDecision {
  if (isInMemoryToolPath(path) || isAiSessionsAttachmentPath(path) || isWorkspaceRootPath(path)) {
    return { action: 'keep' };
  }
  if (pathHasKnownRoot(path, durableRoots)) {
    return { action: 'keep' };
  }
  if (durableRoots.length === 1) {
    return { action: 'prefix', root: durableRoots[0]! };
  }
  if (durableRoots.length === 0) {
    return {
      action: 'error',
      error:
        mode === 'write'
          ? 'No durable workspace folder connected. Connect a folder before writing, or use an in-memory/… path.'
          : 'No workspace folder connected.',
    };
  }
  if (mode === 'write') {
    return { action: 'pick' };
  }
  return {
    action: 'error',
    error: `Path must start with a workspace root (${durableRoots.join(', ')}). Example: ${durableRoots[0]}/${path}`,
  };
}

/**
 * Qualify a tool path against connected folders.
 * A selected project prefixes relative paths and rejects every other root.
 * Several roots and no project return an error instead of asking for a folder.
 */
export function qualifyToolPath(
  path: string,
  folders: Array<{ name: string; type: string }>,
  mode: 'write' | 'read',
  projectFolder?: string,
): QualifyPathResult {
  if (isInMemoryToolPath(path) || isAiSessionsAttachmentPath(path) || isWorkspaceRootPath(path)) {
    return { ok: true, path };
  }

  const { visible, hiddenRoots } = splitToolFolders(folders);
  if (pathHasKnownRoot(path, hiddenRoots)) {
    return { ok: false, error: 'AI chat sessions are not accessible to tools.' };
  }

  const names = visible.map((folder) => folder.name);
  const project = projectFolder && names.includes(projectFolder) ? projectFolder : undefined;
  if (project) {
    if (pathHasKnownRoot(path, names) && !pathHasKnownRoot(path, [project])) {
      return { ok: false, error: `Path must stay under the project folder ${project}/.` };
    }
    if (pathHasKnownRoot(path, [project])) return { ok: true, path };
    return { ok: true, path: joinUnderRoot(project, path), resolvedFrom: path };
  }

  if (pathHasKnownRoot(path, names)) return { ok: true, path };

  const durableRoots = visible.filter((folder) => folder.type !== 'in-memory').map((folder) => folder.name);
  const roots = mode === 'write' ? durableRoots : names.length ? names : durableRoots;
  const decision = decideRootQualification(path, roots, mode);
  if (decision.action === 'keep') return { ok: true, path };
  if (decision.action === 'prefix') {
    return { ok: true, path: joinUnderRoot(decision.root, path), resolvedFrom: path };
  }
  if (decision.action === 'error') return { ok: false, error: decision.error };
  return {
    ok: false,
    error: `Choose a project folder before using a relative path. Connected folders: ${durableRoots.join(', ')}.`,
  };
}
