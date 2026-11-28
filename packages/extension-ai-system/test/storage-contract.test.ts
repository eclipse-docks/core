import { describe, expect, it, vi } from 'vitest';
import { createIndexedDbRoot } from '@eclipse-docks/core';
import type { Storage } from '@strands-agents/sdk';
import { InMemoryStorage } from '@strands-agents/sdk/storage';
import { DirectoryStorage } from '../src/runtime/strands/idb-storage';

// Node's Blob survives fake-indexeddb's structured clone; jsdom's does not, and the full core API needs a DOM.
vi.mock('@eclipse-docks/core', () => import('../../core/src/core/filesys'));

const bytes = (value: string) => new TextEncoder().encode(value);
const text = (data: Uint8Array | null) => (data ? new TextDecoder().decode(data) : null);

const backends: Array<[string, () => Storage]> = [
  ['InMemoryStorage', () => new InMemoryStorage()],
  ['DirectoryStorage on IndexedDB', () => new DirectoryStorage(createIndexedDbRoot('test', crypto.randomUUID()))],
];

describe.each(backends)('Storage contract: %s', (_name, create) => {
  it('round-trips bytes and returns null for missing keys', async () => {
    const storage = create();
    const binary = Uint8Array.from({ length: 256 }, (_, i) => i);
    await storage.write('a/b/blob.bin', binary);
    expect(await storage.read('a/b/blob.bin')).toEqual(binary);
    expect(await storage.read('a/missing')).toBeNull();
  });

  it('overwrites and deletes, and deleting a missing key is a no-op', async () => {
    const storage = create();
    await storage.write('k.json', bytes('one'));
    await storage.write('k.json', bytes('two'));
    expect(text(await storage.read('k.json'))).toBe('two');
    await storage.delete('k.json');
    await storage.delete('k.json');
    expect(await storage.read('k.json')).toBeNull();
  });

  it('lists full keys by string prefix, sorted', async () => {
    const storage = create();
    for (const key of ['s/history/2.json', 's/latest.json', 's/history/1.json', 'other/x']) {
      await storage.write(key, bytes(key));
    }
    expect(await storage.list('s/history/')).toEqual(['s/history/1.json', 's/history/2.json']);
    expect(await storage.list('s/la')).toEqual(['s/latest.json']);
    expect(await storage.list('')).toEqual(['other/x', 's/history/1.json', 's/history/2.json', 's/latest.json']);
    expect(await storage.list('missing/')).toEqual([]);
  });

  it('scopes keys in nested namespaces', async () => {
    const storage = create();
    const chat = storage.namespace!('chat-1');
    const archive = chat.namespace!('archive');
    await archive.write('m_0', bytes('first'));
    await chat.write('snapshots/latest.json', bytes('{}'));
    expect(await archive.list('')).toEqual(['m_0']);
    expect(await chat.list('')).toEqual(['archive/m_0', 'snapshots/latest.json']);
    expect(await storage.list('chat-1/')).toEqual(['chat-1/archive/m_0', 'chat-1/snapshots/latest.json']);
    expect(text(await storage.read('chat-1/archive/m_0'))).toBe('first');
  });
});
