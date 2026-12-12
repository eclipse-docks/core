/**
 * @vitest-environment jsdom
 */
import { describe, expect, expectTypeOf, it } from 'vitest';
import {
  SYSTEM_CODING_AGENTS,
  SYSTEM_MEMORY,
  SYSTEM_SKILLS,
  aiRuntime,
  listMemoryContributions,
  type MemoryContribution,
  type ModelProvider,
  type SkillContribution,
  type StreamChunk,
  type StreamParams,
} from '../src/api';

describe('ai system façade contract', () => {
  it('exports memory and skills slots used by RAG and Canvas', () => {
    expect(SYSTEM_MEMORY).toBe('system.memory');
    expect(SYSTEM_SKILLS).toBe('system.skills');
    expect(SYSTEM_CODING_AGENTS).toBe('system.codingAgents');
    expect(typeof listMemoryContributions).toBe('function');
    expect(typeof aiRuntime.checkpoint).toBe('function');
    expect(typeof aiRuntime.listSnapshots).toBe('function');
    expect(typeof aiRuntime.restoreSnapshot).toBe('function');
    expect(typeof aiRuntime.deleteSession).toBe('function');
  });

  it('keeps WebLLM / RAG / Canvas import shapes', () => {
    expectTypeOf<ModelProvider>().toHaveProperty('id');
    expectTypeOf<ModelProvider>().toHaveProperty('listModels');
    expectTypeOf<ModelProvider>().toHaveProperty('stream');
    expectTypeOf<StreamParams>().toHaveProperty('messages');
    expectTypeOf<StreamChunk>().toHaveProperty('type');
    expectTypeOf<SkillContribution>().toHaveProperty('name');
    expectTypeOf<SkillContribution>().toHaveProperty('label');
    expectTypeOf<SkillContribution>().toHaveProperty('load');
    expectTypeOf<MemoryContribution>().toHaveProperty('search');
    expectTypeOf(aiRuntime.registerExternalProvider).toBeFunction();
    expectTypeOf(aiRuntime.addSystemPromptEnhancer).toBeFunction();
    expectTypeOf(aiRuntime.getProvidersSettings).toBeFunction();
    expectTypeOf(aiRuntime.whenReady).toBeFunction();
  });
});
