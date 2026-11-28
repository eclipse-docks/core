import { contributionRegistry } from '@eclipse-docks/core';

/** One hit from a {@link MemoryContribution.search}. */
export interface MemorySearchHit {
  content: string;
  score?: number;
  metadata?: Record<string, unknown>;
}

/**
 * Declares a cross-session memory store for the AI runtime.
 * Register with `contributionRegistry.registerContribution(SYSTEM_MEMORY, …)`.
 *
 * Without `add` the store is read-only and extraction never targets it.
 */
export interface MemoryContribution {
  name: string;
  /** ContributionRegistry label (required for registration). */
  label: string;
  description: string;
  search: (query: string) => Promise<MemorySearchHit[]>;
  add?: (content: string, metadata?: Record<string, unknown>) => Promise<void>;
  update?: (id: string, content: string) => Promise<void>;
  list?: () => Promise<MemorySearchHit[]>;
  remove?: (id: string) => Promise<void>;
}

/** Contribution slot for durable AI memory stores. */
export const SYSTEM_MEMORY = 'system.memory';

export function isMemoryContribution(value: unknown): value is MemoryContribution {
  if (!value || typeof value !== 'object') return false;
  const entry = value as MemoryContribution;
  return (
    typeof entry.name === 'string' &&
    entry.name.length > 0 &&
    typeof entry.description === 'string' &&
    typeof entry.search === 'function'
  );
}

export function listMemoryContributions(): MemoryContribution[] {
  return contributionRegistry.getContributions(SYSTEM_MEMORY).flatMap((entry) => {
    if (!isMemoryContribution(entry)) return [];
    const label = entry.label || entry.description || entry.name;
    return [{ ...entry, label }];
  });
}
