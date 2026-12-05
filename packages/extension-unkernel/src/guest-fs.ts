import {
  Directory,
  File,
  FileContentType,
  TOPIC_WORKSPACE_CHANGED,
  publish,
  workspaceService,
  type FileContentsOptions,
  type GetResourceOptions,
  type Resource,
} from '@eclipse-docks/core';

export interface GuestEntry {
  name: string;
  kind: 'dir' | 'file';
  size: number;
}

export interface GuestNode {
  kind: 'dir' | 'file';
  size: number;
}

export interface GuestAccess {
  stat(path: string): Promise<GuestNode | null>;
  list(path: string): Promise<GuestEntry[]>;
  read(path: string): Promise<Uint8Array>;
  write(path: string, bytes: Uint8Array): Promise<void>;
  mkdir(path: string): Promise<void>;
  remove(path: string): Promise<void>;
  move(from: string, to: string): Promise<void>;
}

export function guestJoin(parent: string, name: string): string {
  if (parent === '/') return `/${name}`;
  return `${parent}/${name}`;
}

export function parseGuestStat(text: string): GuestNode | null {
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean);
  if (lines[0] === 'missing') return null;
  if (lines[0] === 'd') return { kind: 'dir', size: 0 };
  if (lines[0] === 'f' || lines[0] === 'o') return { kind: 'file', size: numberAt(lines[1]) };
  return null;
}

export function parseGuestListing(text: string): GuestEntry[] {
  const entries: GuestEntry[] = [];
  for (const line of text.split('\n')) {
    if (!line) continue;
    const match = /^([df]) (\d+) ([A-Za-z0-9+/=]+)$/.exec(line.trim());
    if (!match) continue;
    const name = decodeBase64(match[3]).replace(/[\r\n]+$/g, '');
    if (!name || name === '.' || name === '..' || name.includes('/') || name.includes('\0') || name.includes('\n')) continue;
    entries.push({ kind: match[1] === 'd' ? 'dir' : 'file', size: numberAt(match[2]), name });
  }
  return entries;
}

function numberAt(value: string | undefined): number {
  const size = Number(value ?? 0);
  return Number.isSafeInteger(size) && size >= 0 ? size : 0;
}

function decodeBase64(value: string): string {
  const binary = globalThis.atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return new TextDecoder().decode(bytes);
}

function changed(resource: Resource): void {
  publish(TOPIC_WORKSPACE_CHANGED, workspaceService.getWorkspaceSync() ?? resource.getWorkspace());
}

async function bytesOf(contents: unknown): Promise<Uint8Array> {
  if (contents instanceof Uint8Array) return contents;
  if (contents instanceof ArrayBuffer) return new Uint8Array(contents);
  if (typeof contents === 'string') return new TextEncoder().encode(contents);
  if (contents instanceof Blob) return new Uint8Array(await contents.arrayBuffer());
  if (contents instanceof ReadableStream) return new Uint8Array(await new Response(contents).arrayBuffer());
  return new TextEncoder().encode(String(contents ?? ''));
}

export class GuestDirectory extends Directory {
  constructor(
    private readonly access: GuestAccess,
    private guestPath: string,
    private name: string,
    private readonly parent?: Directory,
  ) {
    super();
  }

  getName(): string {
    return this.name;
  }

  getParent(): Directory | undefined {
    return this.parent;
  }

  async listChildren(_forceRefresh: boolean): Promise<Resource[]> {
    const entries = await this.access.list(this.guestPath);
    return entries.map((entry) => this.child(entry));
  }

  async getResource(path: string, options?: GetResourceOptions): Promise<Resource | null> {
    if (!path?.trim()) throw new Error('No path provided');
    const directoryIntent = path.endsWith('/');
    const segments = path.split('/').filter((segment) => segment.trim());
    if (segments.some((segment) => segment === '.' || segment === '..')) return null;

    let current: GuestDirectory = this;
    let mutated = false;
    for (let index = 0; index < segments.length; index += 1) {
      const segment = segments[index]!;
      const isLast = index === segments.length - 1;
      const nextPath = guestJoin(current.guestPath, segment);
      const info = await this.access.stat(nextPath);
      if (!info) {
        if (!options?.create) return null;
        if (isLast && !directoryIntent) {
          await this.access.write(nextPath, new Uint8Array());
          mutated = true;
          const created = new GuestFile(this.access, nextPath, segment, current);
          if (mutated) changed(this);
          return created;
        }
        await this.access.mkdir(nextPath);
        mutated = true;
        current = new GuestDirectory(this.access, nextPath, segment, current);
        continue;
      }
      if (!isLast) {
        if (info.kind !== 'dir') return null;
        current = new GuestDirectory(this.access, nextPath, segment, current);
        continue;
      }
      if (directoryIntent && info.kind !== 'dir') return null;
      if (info.kind === 'dir') return new GuestDirectory(this.access, nextPath, segment, current);
      return new GuestFile(this.access, nextPath, segment, current);
    }
    if (mutated) changed(this);
    return current;
  }

  touch(): void {
    changed(this);
  }

  async delete(name?: string): Promise<void> {
    if (!name) {
      if (!this.parent) return;
      await this.parent.delete(this.name);
      return;
    }
    await this.access.remove(guestJoin(this.guestPath, name));
    changed(this);
  }

  async copyTo(targetPath: string): Promise<void> {
    for (const resource of await this.listChildren(false)) {
      await resource.copyTo(`${targetPath}/${resource.getName()}`);
    }
  }

  async rename(newName: string): Promise<void> {
    const name = newName.trim();
    if (!name || name === this.name || name.includes('/')) return;
    if (!this.parent) {
      this.name = name;
      await workspaceService.updateFolderName(this, name);
      changed(this);
      return;
    }
    const parent = this.parent as GuestDirectory;
    const nextPath = parent.childPath(name);
    await this.access.move(this.guestPath, nextPath);
    this.guestPath = nextPath;
    this.name = name;
    changed(this);
  }

  childPath(name: string): string {
    return guestJoin(this.guestPath, name);
  }

  private child(entry: GuestEntry): Resource {
    const path = guestJoin(this.guestPath, entry.name);
    if (entry.kind === 'dir') return new GuestDirectory(this.access, path, entry.name, this);
    return new GuestFile(this.access, path, entry.name, this);
  }
}

export class GuestFile extends File {
  constructor(
    private readonly access: GuestAccess,
    private guestPath: string,
    private name: string,
    private readonly parent: Directory,
  ) {
    super();
  }

  getName(): string {
    return this.name;
  }

  getParent(): Directory | undefined {
    return this.parent;
  }

  async getContents(options?: FileContentsOptions): Promise<unknown> {
    const bytes = await this.access.read(this.guestPath);
    if (!options || options.contentType === FileContentType.TEXT) return new TextDecoder().decode(bytes);
    const copy = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(copy).set(bytes);
    const blob = new Blob([copy]);
    if (options.blob) return blob;
    if (options.uri) return URL.createObjectURL(blob);
    return blob.stream();
  }

  async saveContents(contents: unknown): Promise<void> {
    await this.access.write(this.guestPath, await bytesOf(contents));
    changed(this);
  }

  async size(): Promise<number | null> {
    const info = await this.access.stat(this.guestPath);
    if (!info || info.kind === 'dir') return null;
    return info.size;
  }

  async delete(): Promise<void> {
    await this.parent.delete(this.name);
  }

  async copyTo(targetPath: string): Promise<void> {
    const contents = await this.getContents({ blob: true });
    const target = await this.getWorkspace().getResource(targetPath, { create: true });
    if (!(target instanceof File)) throw new Error(`Failed to create target file: ${targetPath}`);
    await target.saveContents(contents);
  }

  async rename(newName: string): Promise<void> {
    const name = newName.trim();
    if (!name || name === this.name || name.includes('/')) return;
    if (!(this.parent instanceof GuestDirectory)) return;
    const nextPath = this.parent.childPath(name);
    await this.access.move(this.guestPath, nextPath);
    this.guestPath = nextPath;
    this.name = name;
    changed(this);
  }
}

