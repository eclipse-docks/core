import { Directory, workspaceService } from '@eclipse-docks/core';
import { mountNameAllowed } from './mount-name';

export async function connectedFolder(name: string): Promise<Directory | undefined> {
  const workspace = await workspaceService.getWorkspace();
  if (!workspace) return undefined;
  const resource = await workspace.getResource(`${name}/`);
  if (resource instanceof Directory) return resource;
  return undefined;
}

export async function connectedFolderNames(): Promise<string[]> {
  const folders = await workspaceService.getFolders();
  return folders.map((folder) => folder.name).filter(mountNameAllowed);
}
