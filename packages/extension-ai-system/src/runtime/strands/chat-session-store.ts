import { Directory, File } from '@eclipse-docks/core';
import type { Snapshot } from '@strands-agents/sdk';
import { attachmentStorageKey } from '../attachments/attachment-paths';
import { aiSessionsRoot } from '../ai-sessions-root';
import { DirectoryStorage } from './idb-storage';
import { type ChatAppData, parseChatAppData, safeParseChatAppData } from './app-data';

const MAX_TURN_SNAPSHOTS = 20;
const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

export interface ChatListEntry {
  id: string;
  title: string;
  specialistMode: ChatAppData['specialistMode'];
  updatedAt: number;
  /** Latest snapshot failed to parse or validate. */
  unreadable?: boolean;
}

export interface ImmutableSnapshotMeta {
  id: string;
  kind: 'turn' | 'checkpoint';
  label?: string;
  createdAt: number;
}

function encode(value: unknown): Uint8Array {
  return textEncoder.encode(JSON.stringify(value));
}

function decode(data: Uint8Array): unknown {
  return JSON.parse(textDecoder.decode(data));
}

function snapshotId(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `snap-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function storageFor(sessionId: string): DirectoryStorage {
  return new DirectoryStorage(aiSessionsRoot, sessionId);
}

async function readJson(storage: DirectoryStorage, key: string): Promise<unknown | null> {
  const data = await storage.read(key);
  if (!data) return null;
  return decode(data);
}

async function writeJson(storage: DirectoryStorage, key: string, value: unknown): Promise<void> {
  await storage.write(key, encode(value));
}

function appDataFromSnapshot(snapshot: Snapshot): ChatAppData | null {
  return safeParseChatAppData(snapshot.appData);
}

function requireAppData(snapshot: Snapshot): ChatAppData {
  return parseChatAppData(snapshot.appData);
}

/** Owns the on-disk layout under the AI Sessions root for each chat. */
export class ChatSessionStore {
  async list(): Promise<ChatListEntry[]> {
    const children = await aiSessionsRoot.listChildren(true);
    const entries: ChatListEntry[] = [];
    for (const child of children) {
      if (!(child instanceof Directory)) continue;
      const id = child.getName();
      if (id === 'memory') continue;
      const latest = await this.load(id);
      if (!latest) {
        entries.push({
          id,
          title: id,
          specialistMode: 'build',
          updatedAt: 0,
          unreadable: true,
        });
        continue;
      }
      const appData = appDataFromSnapshot(latest);
      if (!appData) {
        entries.push({
          id,
          title: id,
          specialistMode: 'build',
          updatedAt: Date.parse(latest.createdAt) || 0,
          unreadable: true,
        });
        continue;
      }
      entries.push({
        id,
        title: appData.title,
        specialistMode: appData.specialistMode,
        updatedAt: Date.parse(latest.createdAt) || 0,
      });
    }
    return entries.sort((a, b) => b.updatedAt - a.updatedAt);
  }

  async load(sessionId: string): Promise<Snapshot | null> {
    const raw = await readJson(storageFor(sessionId), 'snapshots/latest.json');
    if (!raw || typeof raw !== 'object') return null;
    return raw as Snapshot;
  }

  async saveLatest(sessionId: string, snapshot: Snapshot): Promise<void> {
    requireAppData(snapshot);
    await writeJson(storageFor(sessionId), 'snapshots/latest.json', snapshot);
  }

  async saveImmutable(
    sessionId: string,
    snapshot: Snapshot,
    meta: { kind: 'turn' | 'checkpoint'; label?: string },
  ): Promise<string> {
    const appData = requireAppData(snapshot);
    const id = snapshotId();
    const stamped: Snapshot = {
      ...snapshot,
      appData: {
        ...appData,
        kind: meta.kind,
        ...(meta.label !== undefined ? { label: meta.label } : {}),
        createdAt: Date.now(),
      },
    };
    parseChatAppData(stamped.appData);
    await writeJson(storageFor(sessionId), `snapshots/history/${id}.json`, stamped);
    if (meta.kind === 'turn') await this.pruneTurnSnapshots(sessionId);
    return id;
  }

  async listImmutable(sessionId: string): Promise<ImmutableSnapshotMeta[]> {
    const storage = storageFor(sessionId);
    const keys = await storage.list('snapshots/history/');
    const metas: ImmutableSnapshotMeta[] = [];
    for (const key of keys) {
      if (!key.endsWith('.json')) continue;
      const id = key.slice('snapshots/history/'.length, -'.json'.length);
      const raw = await readJson(storage, key);
      if (!raw || typeof raw !== 'object') continue;
      const appData = appDataFromSnapshot(raw as Snapshot);
      if (!appData?.kind) continue;
      metas.push({
        id,
        kind: appData.kind,
        label: appData.label,
        createdAt: appData.createdAt ?? (Date.parse((raw as Snapshot).createdAt) || 0),
      });
    }
    return metas.sort((a, b) => b.createdAt - a.createdAt);
  }

  async loadImmutable(sessionId: string, snapshotId: string): Promise<Snapshot | null> {
    const raw = await readJson(storageFor(sessionId), `snapshots/history/${snapshotId}.json`);
    if (!raw || typeof raw !== 'object') return null;
    const snapshot = raw as Snapshot;
    if (!safeParseChatAppData(snapshot.appData)) return null;
    return snapshot;
  }

  /** Write the chosen snapshot as latest.json (caller loads it into the agent). */
  async restore(sessionId: string, snapshot: Snapshot): Promise<void> {
    await this.saveLatest(sessionId, snapshot);
  }

  async fork(
    sourceSessionId: string,
    snapshot: Snapshot,
    newSessionId: string,
  ): Promise<void> {
    const appData = requireAppData(snapshot);
    await this.saveLatest(newSessionId, snapshot);

    const source = storageFor(sourceSessionId);
    const target = storageFor(newSessionId);
    for (const attachment of appData.attachments) {
      const copied = await this.copyAttachmentFile(sourceSessionId, newSessionId, attachment);
      if (copied) continue;
      const key = attachmentStorageKey(attachment);
      const body = (await source.read(key)) ?? (await source.read(`attachments/${attachment.id}`));
      if (body) await target.write(key, body);
    }
    for (const key of await source.list('archive/')) {
      const body = await source.read(key);
      if (body) await target.write(key, body);
    }
  }

  async delete(sessionId: string): Promise<void> {
    const trimmed = sessionId.trim();
    if (!trimmed || trimmed === 'memory') return;
    const existing = await aiSessionsRoot.getResource(trimmed);
    if (existing) await aiSessionsRoot.delete(trimmed);
  }

  async writeAttachment(
    sessionId: string,
    attachment: { id: string; name: string },
    body: string | Uint8Array,
    mime?: string,
  ): Promise<void> {
    const data = typeof body === 'string' ? textEncoder.encode(body) : body;
    const key = attachmentStorageKey(attachment);
    const file = await aiSessionsRoot.getResource(`${sessionId}/${key}`, { create: true });
    if (!(file instanceof File)) throw new Error(`Attachment path '${key}' is not a file`);
    const type = mime?.trim();
    await file.saveContents(new Blob([new Uint8Array(data)], type ? { type } : undefined));
  }

  async readAttachment(
    sessionId: string,
    attachment: { id: string; name: string },
  ): Promise<Uint8Array | null> {
    const storage = storageFor(sessionId);
    return (
      (await storage.read(attachmentStorageKey(attachment))) ??
      (await storage.read(`attachments/${attachment.id}`))
    );
  }

  async deleteAttachment(sessionId: string, attachment: { id: string; name: string }): Promise<void> {
    const storage = storageFor(sessionId);
    await storage.delete(attachmentStorageKey(attachment));
    await storage.delete(`attachments/${attachment.id}`);
  }

  /** Copy attachment file preserving blob mime; returns false when the source file is missing. */
  private async copyAttachmentFile(
    sourceSessionId: string,
    targetSessionId: string,
    attachment: { id: string; name: string },
  ): Promise<boolean> {
    const named = attachmentStorageKey(attachment);
    const legacy = `attachments/${attachment.id}`;
    for (const key of [named, legacy]) {
      const source = await aiSessionsRoot.getResource(`${sourceSessionId}/${key}`);
      if (!(source instanceof File)) continue;
      const blob: Blob = await source.getContents({ blob: true });
      const target = await aiSessionsRoot.getResource(`${targetSessionId}/${named}`, { create: true });
      if (!(target instanceof File)) return false;
      await target.saveContents(blob);
      return true;
    }
    return false;
  }

  private async pruneTurnSnapshots(sessionId: string): Promise<void> {
    const turns = (await this.listImmutable(sessionId)).filter((entry) => entry.kind === 'turn');
    if (turns.length <= MAX_TURN_SNAPSHOTS) return;
    const storage = storageFor(sessionId);
    for (const entry of turns.slice(MAX_TURN_SNAPSHOTS)) {
      await storage.delete(`snapshots/history/${entry.id}.json`);
    }
  }
}

export const chatSessionStore = new ChatSessionStore();
