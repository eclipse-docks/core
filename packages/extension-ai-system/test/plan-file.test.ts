/**
 * @vitest-environment jsdom
 */
import { describe, expect, it } from 'vitest';
import { CREATE_PLAN_TOOL } from '../src/runtime/constants';
import { buildToolCatalog } from '../src/runtime/tools/catalog';
import { buildPlanPrompt, isPlanFilePath, planFileName, planWriteTarget } from '../src/runtime/tools/plan-file';

describe('plan files', () => {
  it('names a plan from a short description', () => {
    expect(planFileName('Add a status bar')).toBe('plan-add-a-status-bar.plan.md');
    expect(planFileName('Todo')).toBe('plan-todo.plan.md');
    expect(isPlanFilePath('My Folder/plan-todo.plan.md')).toBe(true);
    expect(isPlanFilePath('todo-app/todo-app.plan.md')).toBe(true);
    expect(isPlanFilePath('notes.md')).toBe(false);
    expect(isPlanFilePath('plan.md')).toBe(false);
    expect(buildPlanPrompt('My Folder/plan-todo.plan.md')).toContain('# Files');
  });

  it('rewrites an existing plan and only names a new file when none is given', () => {
    expect(planWriteTarget({ path: 'IndexedDB/plan-daily-todos.plan.md', description: 'kanban' })).toEqual({
      path: 'IndexedDB/plan-daily-todos.plan.md',
    });
    expect(planWriteTarget({ description: 'daily todos' })).toEqual({ path: 'plan-daily-todos.plan.md' });
    expect(planWriteTarget({ path: 'notes.md' })).toEqual({ error: 'path must be a *.plan.md file' });
    expect(planWriteTarget({})).toEqual({ error: 'description is required when path is omitted' });
  });

  it('falls back to a short id when the description has no usable characters', () => {
    expect(planFileName('!!!')).toMatch(/^plan-[a-z0-9]+\.plan\.md$/);
  });

  it('offers create_plan only in plan mode', () => {
    expect(buildToolCatalog('plan').some((tool) => tool.name === CREATE_PLAN_TOOL)).toBe(true);
    expect(buildToolCatalog('build').some((tool) => tool.name === CREATE_PLAN_TOOL)).toBe(false);
    expect(buildToolCatalog('explore').some((tool) => tool.name === CREATE_PLAN_TOOL)).toBe(false);
  });
});
