import type { PermissionAction } from '../types';

export interface PermissionHandler {
  (request: {
    toolName: string;
    args: Record<string, unknown>;
    sessionId: string;
  }): Promise<PermissionAction>;
}
