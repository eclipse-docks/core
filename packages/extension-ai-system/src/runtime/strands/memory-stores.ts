import type { MemoryEntry, MemoryStore, SearchOptions } from '@strands-agents/sdk';
import type { MemoryContribution } from '../memory/memory-types';

/** Wrap a docks {@link MemoryContribution} as a Strands {@link MemoryStore}. */
export function memoryStoreFromContribution(contribution: MemoryContribution): MemoryStore {
  const writable = typeof contribution.add === 'function';
  return {
    name: contribution.name,
    description: contribution.description,
    writable,
    async search(query: string, options?: SearchOptions): Promise<MemoryEntry[]> {
      const hits = await contribution.search(query);
      const limit = options?.maxSearchResults;
      const sliced = typeof limit === 'number' ? hits.slice(0, limit) : hits;
      return sliced.map((hit) => ({
        content: hit.content,
        storeName: contribution.name,
        metadata: {
          ...(hit.metadata ?? {}),
          ...(typeof hit.score === 'number' ? { score: hit.score } : {}),
        },
      }));
    },
    ...(writable
      ? {
          async add(content: string, metadata?: Record<string, unknown>): Promise<void> {
            await contribution.add!(content, metadata);
          },
        }
      : {}),
  };
}

export function memoryStoresFromContributions(contributions: MemoryContribution[]): MemoryStore[] {
  return contributions.map(memoryStoreFromContribution);
}
