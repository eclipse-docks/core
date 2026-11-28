import { describe, expect, it } from 'vitest';
import {
  messagePartFromModelStream,
  tokenUsageFromMetadata,
} from '../src/runtime/strands/stream-events';

describe('messagePartFromModelStream', () => {
  it('maps text and reasoning deltas', () => {
    expect(
      messagePartFromModelStream('s1', {
        type: 'modelContentBlockDeltaEvent',
        delta: { type: 'textDelta', text: 'hi' },
      }),
    ).toEqual({ sessionId: 's1', part: { type: 'text', text: 'hi' } });

    expect(
      messagePartFromModelStream('s1', {
        type: 'modelContentBlockDeltaEvent',
        delta: { type: 'reasoningContentDelta', text: 'think' },
      }),
    ).toEqual({
      sessionId: 's1',
      part: { type: 'reasoning', text: 'think', status: 'streaming' },
    });
  });

  it('ignores unrelated stream events', () => {
    expect(
      messagePartFromModelStream('s1', { type: 'modelMessageStartEvent', role: 'assistant' }),
    ).toBeNull();
  });
});

describe('tokenUsageFromMetadata', () => {
  it('reads usage from modelMetadataEvent', () => {
    expect(
      tokenUsageFromMetadata({
        type: 'modelMetadataEvent',
        usage: { inputTokens: 12, outputTokens: 4, totalTokens: 16 },
      }),
    ).toEqual({ inputTokens: 12, outputTokens: 4 });
  });

  it('returns null when usage is missing or empty', () => {
    expect(tokenUsageFromMetadata({ type: 'modelMessageStartEvent', role: 'assistant' })).toBeNull();
    expect(
      tokenUsageFromMetadata({
        type: 'modelMetadataEvent',
        usage: { inputTokens: 0, outputTokens: 0, totalTokens: 0 },
      }),
    ).toBeNull();
  });
});
