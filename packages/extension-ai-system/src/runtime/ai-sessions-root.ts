import { createIndexedDbRoot, registerAll, toastError, workspaceService, type Directory } from '@eclipse-docks/core';
import { AI_SESSIONS_FOLDER_TYPE, AI_SESSIONS_ROOT_NAME } from './constants';

/** Holds every chat folder and the built-in memory; used whether or not it is mounted in the workspace. */
export const aiSessionsRoot: Directory = createIndexedDbRoot(AI_SESSIONS_ROOT_NAME, AI_SESSIONS_FOLDER_TYPE);

export function isAiSessionsRoot(directory: Directory): boolean {
  return directory === aiSessionsRoot;
}

export function registerAiSessionsRoot(): void {
  workspaceService.registerContribution({
    type: AI_SESSIONS_FOLDER_TYPE,
    name: AI_SESSIONS_ROOT_NAME,
    singleton: true,
    // Disconnect only unmounts from the workspace; IndexedDB contents stay for reconnect.
    removable: true,
    canHandle: (input) => input?.aiSessions === true,
    connect: async () => aiSessionsRoot,
    restore: async (data) => (data?.aiSessions === true ? aiSessionsRoot : undefined),
    persist: async (directory) =>
      isAiSessionsRoot(directory) ? { aiSessions: true, name: AI_SESSIONS_ROOT_NAME } : null,
  });

  registerAll({
    command: {
      id: 'connect_ai_sessions',
      name: AI_SESSIONS_ROOT_NAME,
      description: 'Show the stored AI chat sessions and memory as a workspace folder',
      parameters: [],
    },
    handler: {
      execute: async () => {
        try {
          await workspaceService.connectFolder({ aiSessions: true });
        } catch (err) {
          toastError(err instanceof Error ? err.message : String(err));
        }
      },
    },
    contribution: {
      target: 'filebrowser.connections',
      label: AI_SESSIONS_ROOT_NAME,
      icon: 'robot',
    },
  });

  // Keep the store mounted so shell/tools can resolve session attachment paths.
  void workspaceService.connectFolder({ aiSessions: true }).catch(() => undefined);
}
