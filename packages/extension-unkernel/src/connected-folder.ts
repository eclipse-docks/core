import { Directory, workspaceService } from '@eclipse-docks/core';
import { mountNameAllowed } from './mount-name';

export const LINUX_GUEST_FOLDER = 'linux-guest';

export function mountableFolderNames(folders: Array<{ name: string; type: string }>): string[] {
  return folders.filter(mountable).map((folder) => folder.name);
}

function mountable(folder: { name: string; type: string }): boolean {
  return folder.type !== LINUX_GUEST_FOLDER && mountNameAllowed(folder.name);
}

export async function connectedFolder(name: string): Promise<Directory | undefined> {
  const folders = await workspaceService.getFolders();
  if (!folders.some((folder) => folder.name === name && mountable(folder))) return undefined;
  const workspace = await workspaceService.getWorkspace();
  if (!workspace) return undefined;
  const resource = await workspace.getResource(`${name}/`);
  if (resource instanceof Directory) return resource;
  return undefined;
}

export async function connectedFolderNames(): Promise<string[]> {
  return mountableFolderNames(await workspaceService.getFolders());
}
