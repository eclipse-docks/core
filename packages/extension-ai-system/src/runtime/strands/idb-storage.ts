import { Directory, File } from '@eclipse-docks/core';
import type { Storage } from '@strands-agents/sdk';

/**
 * Strands treats storage carrying this registered symbol as already scoped: the context archive then
 * uses the view as its exact root instead of nesting `context/<sessionId>/scopes/agent/<agentId>/`
 * under it, which keeps archive keys independent of the per-instance agent session id.
 */
const STRANDS_NAMESPACED: unique symbol = Symbol.for('strands.storage.namespaced');

function segments(path: string): string[] {
  if (path.includes('\\')) throw new Error(`Invalid storage path '${path}': backslashes are not allowed`);
  const parts = path.split('/').filter(Boolean);
  if (parts.includes('..')) throw new Error(`Invalid storage path '${path}': '..' segments are not allowed`);
  return parts;
}

function joinPath(...parts: string[]): string {
  return parts.flatMap(segments).join('/');
}

function normalizePrefix(prefix: string): string {
  const joined = joinPath(prefix);
  return joined && prefix.endsWith('/') ? `${joined}/` : joined;
}

async function collectFileKeys(dir: Directory, dirKey: string, keys: string[]): Promise<string[]> {
  for (const child of await dir.listChildren(false)) {
    const key = joinPath(dirKey, child.getName());
    if (child instanceof File) keys.push(key);
    else if (child instanceof Directory) await collectFileKeys(child, key, keys);
  }
  return keys;
}

/** Strands {@link Storage} over a workspace directory; keys are `/`-separated paths below the view. */
export class DirectoryStorage implements Storage {
  readonly [STRANDS_NAMESPACED]?: true;

  constructor(
    private readonly root: Directory,
    private readonly base = '',
  ) {
    if (base) this[STRANDS_NAMESPACED] = true;
  }

  namespace(prefix: string): DirectoryStorage {
    return new DirectoryStorage(this.root, joinPath(this.base, prefix));
  }

  async write(key: string, data: Uint8Array): Promise<void> {
    const path = this.path(key);
    const file = await this.root.getResource(path, { create: true });
    if (!(file instanceof File)) throw new Error(`Storage key '${key}' is a directory`);
    await file.saveContents(new Blob([new Uint8Array(data)]));
  }

  async read(key: string): Promise<Uint8Array | null> {
    const file = await this.file(key);
    if (!file) return null;
    const blob: Blob = await file.getContents({ blob: true });
    return new Uint8Array(await blob.arrayBuffer());
  }

  async delete(key: string): Promise<void> {
    await (await this.file(key))?.delete();
  }

  async list(prefix: string): Promise<string[]> {
    const wanted = normalizePrefix(prefix);
    const dirKey = wanted.slice(0, wanted.lastIndexOf('/') + 1);
    const dir = await this.directory(dirKey);
    if (!dir) return [];
    const keys = await collectFileKeys(dir, dirKey, []);
    return keys.filter((key) => key.startsWith(wanted)).sort();
  }

  private path(key: string): string {
    if (segments(key).length === 0) throw new Error('Storage key must not be empty');
    return joinPath(this.base, key);
  }

  private async file(key: string): Promise<File | undefined> {
    const resource = await this.root.getResource(this.path(key));
    return resource instanceof File ? resource : undefined;
  }

  private async directory(dirKey: string): Promise<Directory | undefined> {
    const path = joinPath(this.base, dirKey);
    if (!path) return this.root;
    const resource = await this.root.getResource(path);
    return resource instanceof Directory ? resource : undefined;
  }
}
