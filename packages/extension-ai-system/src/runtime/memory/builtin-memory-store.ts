import { aiSessionsRoot } from '../ai-sessions-root';
import { DirectoryStorage } from '../strands/idb-storage';
import type { MemoryContribution, MemorySearchHit } from './memory-types';

const ENTRIES_KEY = 'entries.json';
const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

interface StoredEntry {
  id: string;
  content: string;
  createdAt: number;
  metadata?: Record<string, unknown>;
}

function storage(): DirectoryStorage {
  return new DirectoryStorage(aiSessionsRoot, 'memory');
}

async function readEntries(): Promise<StoredEntry[]> {
  const data = await storage().read(ENTRIES_KEY);
  if (!data) return [];
  try {
    const parsed = JSON.parse(textDecoder.decode(data)) as unknown;
    return Array.isArray(parsed) ? (parsed as StoredEntry[]) : [];
  } catch {
    return [];
  }
}

async function writeEntries(entries: StoredEntry[]): Promise<void> {
  await storage().write(ENTRIES_KEY, textEncoder.encode(JSON.stringify(entries)));
}

function scoreEntry(query: string, entry: StoredEntry): number {
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);
  if (!terms.length) return 0;
  const hay = entry.content.toLowerCase();
  let hits = 0;
  for (const term of terms) {
    if (hay.includes(term)) hits += 1;
  }
  return hits / terms.length;
}

function toHit(entry: StoredEntry, score?: number): MemorySearchHit {
  return {
    content: entry.content,
    score,
    metadata: { id: entry.id, createdAt: entry.createdAt, ...(entry.metadata ?? {}) },
  };
}

/** Built-in writable memory under `ai-sessions/memory/`. Shared by every chat. */
export const builtinMemoryContribution: MemoryContribution = {
  name: 'builtin',
  label: 'Built-in memory',
  description: 'Standing instructions and preferences shared across chats in this browser profile.',
  async search(query: string) {
    const entries = await readEntries();
    return entries
      .map((entry) => ({ entry, score: scoreEntry(query, entry) }))
      .filter((row) => row.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((row) => toHit(row.entry, row.score));
  },
  async add(content: string, metadata?: Record<string, unknown>) {
    const trimmed = content.trim();
    if (!trimmed) return;
    const entries = await readEntries();
    entries.push({
      id: crypto.randomUUID(),
      content: trimmed,
      createdAt: Date.now(),
      metadata,
    });
    await writeEntries(entries);
  },
  async update(id: string, content: string) {
    const trimmed = content.trim();
    if (!trimmed) return;
    const entries = await readEntries();
    const index = entries.findIndex((entry) => entry.id === id);
    if (index < 0) return;
    entries[index] = { ...entries[index]!, content: trimmed };
    await writeEntries(entries);
  },
  async list() {
    return (await readEntries()).map((entry) => toHit(entry));
  },
  async remove(id: string) {
    const next = (await readEntries()).filter((entry) => entry.id !== id);
    await writeEntries(next);
  },
};

export async function clearBuiltinMemory(): Promise<void> {
  await writeEntries([]);
}
