import { workspaceService } from '@eclipse-docks/core';
import { toWorkspaceToolPath } from '../attachments/attachment-paths';
import { qualifyToolPath, type QualifyPathResult } from './workspace-path-qualify';

export type { QualifyPathResult };

export {
  decideRootQualification,
  joinUnderRoot,
  pathHasKnownRoot,
  qualifyToolPath,
} from './workspace-path-qualify';

/**
 * Ensure tool paths are under a composite workspace root.
 * A selected project folder is the only root. Relative paths are prefixed with it.
 * Several roots and no project return an error instead of opening a folder dialog.
 */
export async function qualifyWorkspaceToolPath(
  rawPath: string,
  mode: 'write' | 'read' = 'write',
  projectFolder?: string,
): Promise<QualifyPathResult> {
  const path = toWorkspaceToolPath(String(rawPath ?? ''));
  const folders = await workspaceService.getFolders();
  return qualifyToolPath(path, folders, mode, projectFolder);
}
