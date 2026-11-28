import { describe, expect, it, vi } from 'vitest';
import { hitlConfigFor } from '../src/runtime/strands/approval-policy';

const catalog = [
  { name: 'fetch', readOnly: true },
  { name: 'shell', readOnly: false },
  { name: 'create_plan', readOnly: false },
];

describe('hitlConfigFor', () => {
  const ask = vi.fn(async () => true);

  it('auto_all allows every tool', () => {
    expect(hitlConfigFor('auto_all', catalog, ask)).toEqual({
      allowedTools: ['*'],
      ask,
    });
  });

  it('manual asks for every tool', () => {
    expect(hitlConfigFor('manual', catalog, ask)).toEqual({ ask });
  });

  it('auto_safe allows read-only tools and enables the classifier', () => {
    expect(hitlConfigFor('auto_safe', catalog, ask)).toEqual({
      allowedTools: ['fetch'],
      classifier: true,
      ask,
    });
  });
});
