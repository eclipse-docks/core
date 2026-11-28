import { describe, expect, it } from 'vitest';
import type { MemoryContribution } from '../src/runtime/memory/memory-types';
import { memoryStoreFromContribution } from '../src/runtime/strands/memory-stores';

describe('memoryStoreFromContribution', () => {
  it('maps search hits and stays read-only without add', async () => {
    const contribution: MemoryContribution = {
      name: 'docs',
      label: 'Docs',
      description: 'Workspace docs',
      async search() {
        return [{ content: 'hello', score: 0.9, metadata: { path: 'a.md' } }];
      },
    };
    const store = memoryStoreFromContribution(contribution);
    expect(store.writable).toBe(false);
    expect(store.add).toBeUndefined();
    const hits = await store.search('q', { maxSearchResults: 1 });
    expect(hits).toEqual([
      {
        content: 'hello',
        storeName: 'docs',
        metadata: { path: 'a.md', score: 0.9 },
      },
    ]);
  });

  it('exposes add when the contribution is writable', async () => {
    const added: string[] = [];
    const contribution: MemoryContribution = {
      name: 'notes',
      label: 'Notes',
      description: 'Notes',
      async search() {
        return [];
      },
      async add(content) {
        added.push(content);
      },
    };
    const store = memoryStoreFromContribution(contribution);
    expect(store.writable).toBe(true);
    await store.add!('remember this');
    expect(added).toEqual(['remember this']);
  });
});
