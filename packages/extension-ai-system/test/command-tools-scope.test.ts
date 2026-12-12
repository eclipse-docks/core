/**
 * @vitest-environment jsdom
 */
import { activeEditorSignal, COMMAND_TAG_SHELL, registerAll } from '@eclipse-docks/core';
import { describe, expect, it } from 'vitest';
import { buildCommandTools } from '../src/runtime/tools/command-tools';
import { setShellPromptHandler } from '../src/runtime/tools/shell-prompt';

function toolByName(name: string) {
  return buildCommandTools().find((tool) => tool.name === name);
}

describe('buildCommandTools', () => {
  it('omits a command whose canExecute is false for the current editor', () => {
    registerAll({
      command: {
        id: 'canvas.test.only_when_marked',
        name: 'Marked',
        description: 'only when the active editor is marked',
        parameters: [],
      },
      handler: {
        canExecute: (context) => (context.activeEditor as { marked?: boolean } | null)?.marked === true,
        execute: () => 'ok',
      },
    });
    activeEditorSignal.set(null as never);
    expect(toolByName('canvas_test_only_when_marked')).toBeUndefined();

    activeEditorSignal.set({ marked: true } as never);
    expect(toolByName('canvas_test_only_when_marked')).toBeDefined();
    activeEditorSignal.set(null as never);
  });

  it('exposes shell and omits shell-tagged verbs', () => {
    registerAll({
      command: {
        id: 'shell',
        name: 'Shell',
        description: 'placeholder',
        parameters: [
          { name: 'line', description: 'line', required: false },
          { name: 'cwd', description: 'cwd', required: false },
        ],
      },
      handler: { execute: () => 'ok' },
    });
    registerAll({
      command: {
        id: 'shelltest_verb',
        name: 'Verb',
        description: 'a test verb',
        tags: [COMMAND_TAG_SHELL],
        grants: ['r', 'w'],
        parameters: [],
      },
      handler: { execute: () => 'v' },
    });
    const tools = buildCommandTools();
    expect(tools.some((tool) => tool.name === 'ls')).toBe(false);
    expect(tools.some((tool) => tool.name === 'mkdir')).toBe(false);
    expect(tools.some((tool) => tool.name === 'shelltest_verb')).toBe(false);
    const shell = tools.find((tool) => tool.name === 'shell');
    expect(shell?.description).toContain('one shared shell');
    expect(shell?.description).toContain('help');
    expect(shell?.description).toContain('--commands');
    expect(shell?.description).toContain('&&');
    expect(shell?.description).not.toContain('Commands:');
    expect(shell?.description).not.toContain('shelltest_verb');
    expect(shell?.inputSchema && 'properties' in (shell.inputSchema as object)).toBe(true);
  });

  it('continues shell in the same directory and blocks writes while planning', async () => {
    registerAll({
      command: {
        id: 'shell',
        name: 'Shell',
        description: 'shell',
        parameters: [
          { name: 'line', description: 'line', required: false },
          { name: 'cwd', description: 'cwd', required: false },
        ],
      },
      handler: {
        ranking: 100,
        execute: (context) => {
          const line = String(context.params?.line ?? '');
          if (line.startsWith('cd ')) {
            return { cwd: line.slice(3).trim(), success: true, results: [], jobs: [] };
          }
          return { cwd: context.cwd ?? '', success: true, results: [context.cwd ?? ''], jobs: [] };
        },
      },
    });
    const shell = toolByName('shell');
    expect(shell).toBeDefined();

    const listed = await shell!.run(
      { commands: ['cd IndexedDB', 'ls'] },
      { sessionId: 'chat-shell-1', role: 'build' },
    );
    expect(listed).toMatchObject({
      cwd: 'IndexedDB',
      commands: [
        { command: 'cd IndexedDB', ok: true },
        { command: 'ls', ok: true, output: { results: ['IndexedDB'] } },
      ],
    });

    const other = await shell!.run({ commands: ['ls'] }, { sessionId: 'chat-shell-2', role: 'build' });
    expect(other).toMatchObject({
      cwd: '',
      commands: [{ command: 'ls', ok: true, output: { results: [''] } }],
    });

    await expect(
      shell!.run({ commands: ['mkdir notes'] }, { sessionId: 'chat-shell-1', role: 'plan' }),
    ).rejects.toThrow(/\(r\)/);

    const project = await shell!.run(
      { commands: ['ls'] },
      { sessionId: 'chat-shell-project', role: 'build', projectFolder: 'App' },
    );
    expect(project).toMatchObject({ cwd: 'App' });
  });

  it('asks the chat when a shell command needs an answer', async () => {
    registerAll({
      command: {
        id: 'shell',
        name: 'Shell',
        description: 'shell',
        parameters: [{ name: 'line', description: 'line', required: false }],
      },
      handler: {
        ranking: 200,
        execute: async (context) => {
          const answer = await context.ask?.({
            kind: 'choice',
            message: 'Delete notes?',
            choices: ['Yes', 'No'],
            custom: false,
          });
          return { cwd: '', success: true, results: [answer ?? ''], jobs: [] };
        },
      },
    });
    const previous = setShellPromptHandler(async (request) => {
      expect(request.sessionId).toBe('chat-ask');
      expect(request.kind).toBe('choice');
      expect(request.choices).toEqual(['Yes', 'No']);
      expect(request.message).toBe('Delete notes?');
      return 'Yes';
    });
    try {
      const shell = toolByName('shell');
      expect(shell).toBeDefined();
      const result = await shell!.run(
        { commands: ['rm notes'] },
        { sessionId: 'chat-ask', role: 'build' },
      );
      expect(result).toMatchObject({
        commands: [{ command: 'rm notes', ok: true, output: { results: ['Yes'] } }],
      });
    } finally {
      setShellPromptHandler(previous);
    }
  });
});
