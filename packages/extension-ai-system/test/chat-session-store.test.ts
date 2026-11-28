import { describe, expect, it, vi } from 'vitest';
import type { Snapshot } from '@strands-agents/sdk';
import { ChatSessionStore } from '../src/runtime/strands/chat-session-store';
import type { ChatAppData } from '../src/runtime/strands/app-data';

vi.mock('@eclipse-docks/core', () => import('../../core/src/core/filesys'));

function snapshot(appData: ChatAppData, createdAt = '2026-01-01T00:00:00.000Z'): Snapshot {
  return {
    scope: 'agent',
    schemaVersion: '1.0',
    createdAt,
    data: { messages: [] },
    appData,
  };
}

function appData(partial: Partial<ChatAppData> = {}): ChatAppData {
  return {
    v: 1,
    title: 'Chat',
    specialistMode: 'build',
    attachments: [],
    ...partial,
  };
}

describe('ChatSessionStore', () => {
  const store = new ChatSessionStore();

  it('saves and loads latest with validated appData', async () => {
    const sessionId = `chat-${crypto.randomUUID()}`;
    await store.saveLatest(sessionId, snapshot(appData({ title: 'Todos' })));
    const loaded = await store.load(sessionId);
    expect(loaded?.appData).toMatchObject({ v: 1, title: 'Todos' });
    await store.delete(sessionId);
  });

  it('rejects latest writes without valid appData', async () => {
    const sessionId = `chat-${crypto.randomUUID()}`;
    await expect(
      store.saveLatest(sessionId, snapshot({ title: 'x' } as ChatAppData)),
    ).rejects.toThrow();
  });

  it('stores immutable turns, prunes to 20, and keeps checkpoints', async () => {
    const sessionId = `chat-${crypto.randomUUID()}`;
    await store.saveLatest(sessionId, snapshot(appData({ title: 'Prune' })));
    for (let i = 0; i < 22; i++) {
      await store.saveImmutable(sessionId, snapshot(appData({ title: `t${i}` })), { kind: 'turn' });
    }
    await store.saveImmutable(sessionId, snapshot(appData({ title: 'cp' })), {
      kind: 'checkpoint',
      label: 'Manual',
    });

    const metas = await store.listImmutable(sessionId);
    expect(metas.filter((entry) => entry.kind === 'turn')).toHaveLength(20);
    expect(metas.some((entry) => entry.kind === 'checkpoint' && entry.label === 'Manual')).toBe(true);
    await store.delete(sessionId);
  });

  it('lists chats, forks attachments, and deletes folders', async () => {
    const sourceId = `chat-${crypto.randomUUID()}`;
    const forkId = `chat-${crypto.randomUUID()}`;
    const snap = snapshot(
      appData({
        title: 'Source',
        attachments: [{ id: 'a1', name: 'note.txt', kind: 'text' }],
      }),
    );
    await store.saveLatest(sourceId, snap);
    const note = { id: 'a1', name: 'note.txt' };
    await store.writeAttachment(sourceId, note, 'hello');
    await store.fork(sourceId, snap, forkId);

    expect(await store.readAttachment(forkId, note)).toEqual(new TextEncoder().encode('hello'));
    const listed = await store.list();
    expect(listed.some((entry) => entry.id === sourceId && entry.title === 'Source')).toBe(true);

    await store.delete(sourceId);
    await store.delete(forkId);
    expect(await store.load(sourceId)).toBeNull();
  });
});
