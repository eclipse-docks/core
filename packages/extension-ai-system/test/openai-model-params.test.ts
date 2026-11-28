import { describe, expect, it } from 'vitest';
import { openAiModelParams } from '../src/runtime/models/openai-model-params';

describe('openAiModelParams', () => {
  it('maps effort to reasoning.effort for the Responses API', () => {
    expect(
      openAiModelParams({
        api: 'responses',
        effort: 'high',
        providerOptions: { reasoning_effort: 'none', temperature: 0 },
        hasTools: true,
      }),
    ).toEqual({ temperature: 0, reasoning: { effort: 'high' } });
  });

  it('omits reasoning when Responses effort is none', () => {
    expect(
      openAiModelParams({
        api: 'responses',
        effort: 'none',
        providerOptions: { reasoning_effort: 'none' },
        hasTools: true,
      }),
    ).toEqual({});
  });

  it('keeps chat reasoning_effort none when tools are present', () => {
    expect(
      openAiModelParams({
        api: 'chat',
        effort: 'medium',
        providerOptions: { reasoning_effort: 'medium' },
        hasTools: true,
      }),
    ).toEqual({ reasoning_effort: 'none' });
  });

  it('keeps chat reasoning_effort when there are no tools', () => {
    expect(
      openAiModelParams({
        api: 'chat',
        effort: 'high',
        hasTools: false,
      }),
    ).toEqual({ reasoning_effort: 'high' });
  });
});
