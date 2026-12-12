import { describe, expect, it } from 'vitest';
import {
  decideRootQualification,
  joinUnderRoot,
  pathHasKnownRoot,
  qualifyToolPath,
  splitToolFolders,
} from '../src/runtime/tools/workspace-path-qualify';

describe('workspace path qualification', () => {
  it('hides the AI session store from tools', () => {
    const folders = [
      { name: 'My Folder', type: 'indexeddb' },
      { name: 'AI Sessions', type: 'ai-sessions' },
    ];
    expect(splitToolFolders(folders)).toEqual({ visible: [folders[0]], hiddenRoots: ['AI Sessions'] });
  });

  it('detects known composite roots', () => {
    expect(pathHasKnownRoot('tests/demo.canvas.js', ['tests'])).toBe(true);
    expect(pathHasKnownRoot('demo.canvas.js', ['tests'])).toBe(false);
    expect(pathHasKnownRoot('in-memory/sess/a.png', ['tests', 'in-memory'])).toBe(true);
  });

  it('joins under a chosen root', () => {
    expect(joinUnderRoot('tests', 'demo.canvas.js')).toBe('tests/demo.canvas.js');
    expect(joinUnderRoot('tests/', 'sub/demo.canvas.js')).toBe('tests/sub/demo.canvas.js');
  });

  it('auto-prefixes when a single durable root exists', () => {
    expect(decideRootQualification('demo.canvas.js', ['tests'], 'write')).toEqual({
      action: 'prefix',
      root: 'tests',
    });
  });

  it('asks the user to pick when several durable roots exist on write', () => {
    expect(decideRootQualification('demo.canvas.js', ['tests', 'docs'], 'write')).toEqual({
      action: 'pick',
    });
  });

  it('keeps already-rooted, in-memory, and AI Sessions attachment paths', () => {
    expect(decideRootQualification('tests/demo.canvas.js', ['tests'], 'write')).toEqual({
      action: 'keep',
    });
    expect(decideRootQualification('in-memory/sess/a.png', ['tests'], 'write')).toEqual({
      action: 'keep',
    });
    expect(
      decideRootQualification('AI Sessions/sess/attachments/a.png', ['tests'], 'write'),
    ).toEqual({ action: 'keep' });
  });

  it('errors on write with no durable roots', () => {
    const result = decideRootQualification('demo.canvas.js', [], 'write');
    expect(result.action).toBe('error');
  });

  it('errors on ambiguous read instead of opening a picker', () => {
    const result = decideRootQualification('demo.canvas.js', ['tests', 'docs'], 'read');
    expect(result.action).toBe('error');
  });

  it('prefixes a relative path with the project folder and rejects another root', () => {
    const folders = [
      { name: 'App', type: 'indexeddb' },
      { name: 'Docs', type: 'indexeddb' },
      { name: 'AI Sessions', type: 'ai-sessions' },
    ];
    expect(qualifyToolPath('notes.md', folders, 'write', 'App')).toEqual({
      ok: true,
      path: 'App/notes.md',
      resolvedFrom: 'notes.md',
    });
    expect(qualifyToolPath('App/notes.md', folders, 'write', 'App')).toEqual({ ok: true, path: 'App/notes.md' });
    expect(qualifyToolPath('Docs/notes.md', folders, 'write', 'App')).toEqual({
      ok: false,
      error: 'Path must stay under the project folder App/.',
    });
    expect(qualifyToolPath('AI Sessions/secret.md', folders, 'read', 'App').ok).toBe(false);
  });

  it('does not open a folder dialog when several folders are connected and none is selected', () => {
    const folders = [
      { name: 'App', type: 'indexeddb' },
      { name: 'Docs', type: 'indexeddb' },
    ];
    const result = qualifyToolPath('notes.md', folders, 'write');
    expect(result).toEqual({
      ok: false,
      error: 'Choose a project folder before using a relative path. Connected folders: App, Docs.',
    });
  });
});
