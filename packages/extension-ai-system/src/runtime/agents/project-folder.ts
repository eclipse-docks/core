import { splitToolFolders } from '../tools/workspace-path-qualify';
import type { CodingAgentContribution } from './types';

export function projectFoldersFrom<T extends { name: string; type: string }>(folders: T[]): T[] {
  return splitToolFolders(folders).visible;
}

/** Stored folder when it is still connected; otherwise the only visible folder. */
export function effectiveProjectFolder(
  folders: Array<{ name: string; type: string }>,
  stored?: string,
): string | undefined {
  const names = projectFoldersFrom(folders).map((folder) => folder.name);
  if (stored && names.includes(stored)) return stored;
  if (names.length === 1) return names[0];
  return undefined;
}

export function projectTriggerLabel(
  folders: Array<{ name: string; type: string }>,
  stored?: string,
): string {
  const names = projectFoldersFrom(folders).map((folder) => folder.name);
  if (!names.length) return 'No project';
  if (stored && names.includes(stored)) return stored;
  if (names.length === 1) return names[0]!;
  return 'Project';
}

/** cwd for session/new. A contribution may replace the folder name. */
export function codingAgentCwd(agent: CodingAgentContribution, projectFolder?: string): string {
  if (projectFolder && agent.cwd) return agent.cwd(projectFolder);
  if (projectFolder) return projectFolder;
  return '/';
}
