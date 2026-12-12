import { File, getInMemoryRoot, IN_MEMORY_ROOT_NAME, workspaceService } from '@eclipse-docks/core';
import { CREATE_PLAN_TOOL } from '../constants';
import type { ToolDefinition } from './definition';
import { isPlanFilePath, planWriteTarget } from './plan-file';
import { qualifyWorkspaceToolPath } from './workspace-path';
import { isInMemoryToolPath, isWorkspaceRootPath } from './workspace-path-qualify';

async function resolveFile(path: string): Promise<File | null> {
  if (isInMemoryToolPath(path)) {
    const root = getInMemoryRoot();
    const relative =
      path === IN_MEMORY_ROOT_NAME ? '' : path.slice(`${IN_MEMORY_ROOT_NAME}/`.length);
    if (!relative) return null;
    const resource = await root.getResource(relative, { create: true });
    return resource instanceof File ? resource : null;
  }

  const workspace = await workspaceService.getWorkspace();
  if (!workspace || isWorkspaceRootPath(path)) return null;
  const resource = await workspace.getResource(path, { create: true });
  return resource instanceof File ? resource : null;
}

export const createPlanTool: ToolDefinition = {
  name: CREATE_PLAN_TOOL,
  description: 'Write the plan document in plan mode.',
  inputSchema: {
    type: 'object',
    properties: {
      path: {
        type: 'string',
        description: 'Existing *.plan.md to rewrite. Required when this work already has a plan.',
      },
      description: {
        type: 'string',
        description:
          'Short description for a new file name, such as "todo" or "add status bar". Omit when path is set.',
      },
      contents: {
        type: 'string',
        description: 'The full plan document.',
      },
    },
    required: ['contents'],
  },
  readOnly: false,
  async run(args, ctx) {
    const contents = String(args.contents ?? '');
    if (!contents.trim()) throw new Error('Plan contents are empty');
    const target = planWriteTarget(args);
    if ('error' in target) throw new Error(target.error);
    const qualified = await qualifyWorkspaceToolPath(target.path, 'write', ctx.projectFolder);
    if (!qualified.ok) throw new Error(qualified.error);
    if (!isPlanFilePath(qualified.path)) throw new Error('path must be a *.plan.md file');
    const resource = await resolveFile(qualified.path);
    if (!resource) throw new Error('No workspace / not a file');
    await resource.saveContents(contents);
    return { path: resource.getWorkspacePath() || qualified.path };
  },
};
