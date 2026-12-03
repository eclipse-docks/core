import { Directory, File, FileContentType } from '@eclipse-docks/core';

type FsFileType = 'file' | 'dir' | 'symlink';

export interface FsAttr {
  type: FsFileType;
  mode?: number;
  size?: number;
  uid?: number;
  gid?: number;
  version?: number;
}

export interface FsDirEntry {
  name: string;
  type: FsFileType;
}

export interface FsSetAttr {
  mode?: number;
  uid?: number;
  gid?: number;
  size?: number;
  atimeMs?: number;
  mtimeMs?: number;
}

export interface FsOpenFlags {
  read: boolean;
  write: boolean;
  truncate: boolean;
  append: boolean;
}

export interface FsFile {
  read(offset: number, length: number): Promise<Uint8Array>;
  write?(offset: number, data: Uint8Array): Promise<number>;
  getattr?(): Promise<FsAttr>;
  setattr?(attr: FsSetAttr): Promise<void>;
  fsync?(): Promise<void>;
  close?(): Promise<void>;
}

function errno(code: string): Error {
  const error = new Error(code);
  (error as Error & { code: string }).code = code;
  return error;
}

function relativePath(path: string): string {
  if (!path || path === '/') return '';
  return path.replace(/^\/+/, '').replace(/\/+$/, '');
}

function splitPath(path: string): { parent: string; name: string } | null {
  const relative = relativePath(path);
  if (!relative) return null;
  const slash = relative.lastIndexOf('/');
  if (slash < 0) return { parent: '', name: relative };
  return { parent: relative.slice(0, slash), name: relative.slice(slash + 1) };
}

function copyBytes(source: ArrayLike<number>): Uint8Array {
  return new Uint8Array(source);
}

function blobBytes(blob: Blob): Promise<Uint8Array> {
  const read = (blob as Blob & { arrayBuffer?: () => Promise<ArrayBuffer> }).arrayBuffer;
  if (typeof read === 'function') return read.call(blob).then((buffer) => new Uint8Array(buffer));
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Uint8Array(reader.result as ArrayBuffer));
    reader.onerror = () => reject(reader.error ?? new Error('read failed'));
    reader.readAsArrayBuffer(blob);
  });
}

async function toBytes(contents: unknown): Promise<Uint8Array> {
  if (contents instanceof Uint8Array) return copyBytes(contents);
  if (contents instanceof ArrayBuffer) return new Uint8Array(contents);
  if (ArrayBuffer.isView(contents)) {
    return copyBytes(new Uint8Array(contents.buffer, contents.byteOffset, contents.byteLength));
  }
  if (contents instanceof Blob) return blobBytes(contents);
  if (typeof contents === 'string') return new TextEncoder().encode(contents);
  return new TextEncoder().encode(contents == null ? '' : String(contents));
}

async function readFileBytes(file: File): Promise<Uint8Array> {
  const contents = await file.getContents({ contentType: FileContentType.BINARY, blob: true });
  return toBytes(contents);
}

class OpenFile implements FsFile {
  private bytes: Uint8Array<ArrayBufferLike> = new Uint8Array();
  private dirty = false;

  constructor(
    private readonly file: File,
    private readonly flags: FsOpenFlags,
  ) {}

  async load(): Promise<void> {
    this.bytes = this.flags.truncate ? new Uint8Array() : await readFileBytes(this.file);
    this.dirty = this.flags.truncate;
  }

  async read(offset: number, length: number): Promise<Uint8Array> {
    const start = Math.max(0, Math.min(offset, this.bytes.length));
    const end = Math.max(start, Math.min(start + length, this.bytes.length));
    return this.bytes.slice(start, end);
  }

  async write(offset: number, data: Uint8Array): Promise<number> {
    const at = this.flags.append ? this.bytes.length : Math.max(0, offset);
    const end = at + data.length;
    if (end > this.bytes.length) {
      const next = new Uint8Array(end);
      next.set(this.bytes);
      this.bytes = next;
    }
    this.bytes.set(data, at);
    this.dirty = true;
    return data.length;
  }

  async getattr(): Promise<FsAttr> {
    return fileAttr(this.bytes.length);
  }

  async setattr(attr: FsSetAttr): Promise<void> {
    if (attr.size === undefined) return;
    const size = Math.max(0, attr.size);
    const next = new Uint8Array(size);
    next.set(this.bytes.subarray(0, size));
    this.bytes = next;
    this.dirty = true;
  }

  async fsync(): Promise<void> {
    await this.flush();
  }

  async close(): Promise<void> {
    await this.flush();
  }

  private async flush(): Promise<void> {
    if (!this.dirty) return;
    await this.file.saveContents(new Blob([this.bytes.slice()]));
    this.dirty = false;
  }
}

function fileAttr(size: number): FsAttr {
  return { type: 'file', mode: 0o644, size, uid: 1000, gid: 1000, version: 0 };
}

function dirAttr(): FsAttr {
  return { type: 'dir', mode: 0o755, size: 0, uid: 1000, gid: 1000, version: 0 };
}

/** One connected folder, served to the guest as a 9p filesystem. */
export class DocksFs {
  constructor(private readonly root: Directory) {}

  async getattr(path: string): Promise<FsAttr> {
    const resource = await this.lookup(path);
    if (!resource) throw errno('ENOENT');
    if (resource instanceof Directory) return dirAttr();
    if (!(resource instanceof File)) throw errno('EIO');
    const size = await resource.size();
    return fileAttr(size ?? 0);
  }

  async readdir(path: string): Promise<FsDirEntry[]> {
    const resource = await this.lookup(path);
    if (!resource) throw errno('ENOENT');
    if (!(resource instanceof Directory)) throw errno('ENOTDIR');
    const children = await resource.listChildren(true);
    return children.map((child) => ({
      name: child.getName(),
      type: child instanceof Directory ? 'dir' as const : 'file' as const,
    }));
  }

  async open(path: string, flags: FsOpenFlags): Promise<FsFile> {
    const resource = await this.lookup(path);
    if (!resource) throw errno('ENOENT');
    if (resource instanceof Directory) throw errno('EISDIR');
    if (!(resource instanceof File)) throw errno('EIO');
    const opened = new OpenFile(resource, flags);
    await opened.load();
    return opened;
  }

  async create(path: string): Promise<FsFile> {
    const existing = await this.lookup(path);
    if (existing) throw errno('EEXIST');
    const file = await this.createFile(path);
    const opened = new OpenFile(file, { read: true, write: true, truncate: true, append: false });
    await opened.load();
    return opened;
  }

  async mkdir(path: string): Promise<void> {
    const existing = await this.lookup(path);
    if (existing) throw errno('EEXIST');
    const parts = splitPath(path);
    if (!parts) throw errno('EEXIST');
    const parent = await this.parentDirectory(parts.parent);
    const created = await parent.getResource(`${parts.name}/`, { create: true });
    if (!(created instanceof Directory)) throw errno('EIO');
  }

  async remove(path: string, dir: boolean): Promise<void> {
    const resource = await this.lookup(path);
    if (!resource) throw errno('ENOENT');
    if (dir) {
      if (!(resource instanceof Directory)) throw errno('ENOTDIR');
      const children = await resource.listChildren(true);
      if (children.length > 0) throw errno('ENOTEMPTY');
    } else if (resource instanceof Directory) {
      throw errno('EISDIR');
    }
    await resource.delete();
  }

  async rename(from: string, to: string): Promise<void> {
    const source = await this.lookup(from);
    if (!source) throw errno('ENOENT');
    const target = await this.lookup(to);
    if (target) {
      if (target instanceof Directory) {
        const children = await target.listChildren(true);
        if (children.length > 0) throw errno('ENOTEMPTY');
      }
      if (source instanceof Directory && !(target instanceof Directory)) throw errno('ENOTDIR');
      if (!(source instanceof Directory) && target instanceof Directory) throw errno('EISDIR');
      await target.delete();
    }
    await this.move(source, to);
  }

  async setattr(path: string, attr: FsSetAttr): Promise<void> {
    if (attr.size === undefined) return;
    const resource = await this.lookup(path);
    if (!resource) throw errno('ENOENT');
    if (resource instanceof Directory) throw errno('EISDIR');
    if (!(resource instanceof File)) throw errno('EIO');
    const bytes = await readFileBytes(resource);
    const size = Math.max(0, attr.size);
    const next = new Uint8Array(size);
    next.set(bytes.subarray(0, size));
    await resource.saveContents(new Blob([next]));
  }

  private async lookup(path: string): Promise<Directory | File | null> {
    const relative = relativePath(path);
    if (!relative) return this.root;
    const resource = await this.root.getResource(relative);
    if (!resource) return null;
    if (resource instanceof Directory || resource instanceof File) return resource;
    return null;
  }

  private async parentDirectory(parent: string): Promise<Directory> {
    if (!parent) return this.root;
    const resource = await this.root.getResource(parent);
    if (!(resource instanceof Directory)) throw errno('ENOENT');
    return resource;
  }

  private async createFile(path: string): Promise<File> {
    const parts = splitPath(path);
    if (!parts) throw errno('EISDIR');
    const parent = await this.parentDirectory(parts.parent);
    const created = await parent.getResource(parts.name, { create: true });
    if (!(created instanceof File)) throw errno('EIO');
    return created;
  }

  private async move(source: Directory | File, to: string): Promise<void> {
    const parts = splitPath(to);
    if (!parts) throw errno('EINVAL');
    const parent = await this.parentDirectory(parts.parent);
    if (source.getParent() === parent) {
      await source.rename(parts.name);
      return;
    }
    if (source instanceof File) {
      const contents = await source.getContents({ contentType: FileContentType.BINARY, blob: true });
      const created = await parent.getResource(parts.name, { create: true });
      if (!(created instanceof File)) throw errno('EIO');
      await created.saveContents(contents);
      await source.delete();
      return;
    }
    const created = await parent.getResource(`${parts.name}/`, { create: true });
    if (!(created instanceof Directory)) throw errno('EIO');
    await copyDirectory(source, created);
    await source.delete();
  }
}

async function copyDirectory(source: Directory, target: Directory): Promise<void> {
  for (const child of await source.listChildren(true)) {
    if (child instanceof Directory) {
      const nested = await target.getResource(`${child.getName()}/`, { create: true });
      if (!(nested instanceof Directory)) throw errno('EIO');
      await copyDirectory(child, nested);
      continue;
    }
    if (!(child instanceof File)) continue;
    const contents = await child.getContents({ contentType: FileContentType.BINARY, blob: true });
    const created = await target.getResource(child.getName(), { create: true });
    if (!(created instanceof File)) throw errno('EIO');
    await created.saveContents(contents);
  }
}
