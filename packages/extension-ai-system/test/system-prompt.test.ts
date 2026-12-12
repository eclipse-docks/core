import { describe, expect, it } from 'vitest';
import { systemPromptFor } from '../src/runtime/specialists';

describe('specialist prompts', () => {
  it('tells a build turn how to implement plans', () => {
    const prompt = systemPromptFor('build', 'implement the app defined in the specs file');
    expect(prompt).toContain('implement the app defined in the specs file');
    expect(prompt).toContain('create or update each file under # Files');
    expect(prompt).toContain('revise that same plan file first');
    expect(prompt).toContain('do not leave the plan describing the old behavior');
  });

  it('tells a plan turn to stay read-only and propose steps', () => {
    const prompt = systemPromptFor('plan', 'add a status bar');
    expect(prompt).toContain('Mode: PLAN');
    expect(prompt).toContain('create_plan');
    expect(prompt).toContain('# Spec');
    expect(prompt).toContain('WHEN');
    expect(prompt).toContain('plan-<short-description>.plan.md');
    expect(prompt).toContain('Do not create a second plan file');
    expect(prompt).toContain('paraphrased in correct language');
    expect(prompt).toContain("Do not copy the user's text");
    expect(prompt).toContain('Do not write the implementation during plan mode');
    expect(prompt).toContain('one short sentence');
    expect(prompt).toContain('add a status bar');
  });

  it('names the selected project folder in the path rule', () => {
    const prompt = systemPromptFor('build', 'edit the readme', { projectFolder: 'App' });
    expect(prompt).toContain('Workspace paths are under App/.');
  });

  it('tells an attachment turn where to read files', () => {
    const prompt = systemPromptFor('build', 'rebuild this screenshot', { hasAttachments: true });
    expect(prompt).toContain('Do not connect a folder to find attachments');
  });
});
