import { describe, expect, it } from 'vitest';
import { Directory, File, FileContentType, MemoryRootDirectory } from '@eclipse-docks/core';
import { mountableFolderNames } from '../src/connected-folder';
import { DocksFs } from '../src/docks-fs';
import {
  defaultGuestMountPath,
  guestMountPath,
  mountNameAllowed,
  mountPathsConflict,
  storedMounts,
} from '../src/mount-name';

function codeOf(error: unknown): string {
  if (error instanceof Error && 'code' in error) return String((error as { code?: string }).code);
  return '';
}

function folder(): Directory {
  return new MemoryRootDirectory('project');
}

const flags = { read: true, write: true, truncate: false, append: false };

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

async function text(file: File): Promise<string> {
  const contents = await file.getContents({ contentType: FileContentType.BINARY, blob: true });
  const bytes = contents instanceof Blob ? await blobBytes(contents) : new TextEncoder().encode(String(contents ?? ''));
  return new TextDecoder().decode(bytes);
}

describe('mount names', () => {
  it('accepts a single path segment', () => {
    expect(mountNameAllowed('notes')).toBe(true);
    expect(mountNameAllowed('')).toBe(false);
    expect(mountNameAllowed('.')).toBe(false);
    expect(mountNameAllowed('..')).toBe(false);
    expect(mountNameAllowed('a/b')).toBe(false);
    expect(mountNameAllowed('a\0b')).toBe(false);
  });

  it('accepts an absolute guest path and keeps older mounts under /mnt', () => {
    expect(guestMountPath('/mnt/./notes/')).toBe('/mnt/notes');
    expect(guestMountPath('/home/user/src')).toBe('/home/user/src');
    expect(guestMountPath('/mnt/My Folder')).toBe('/mnt/My Folder');
    expect(guestMountPath('/')).toBeUndefined();
    expect(guestMountPath('notes')).toBeUndefined();
    expect(guestMountPath('/mnt/../etc')).toBeUndefined();
    expect(guestMountPath('/mnt/a,b')).toBeUndefined();
    expect(defaultGuestMountPath('notes')).toBe('/mnt/notes');
    expect(mountPathsConflict('/mnt', '/mnt/notes')).toBe(true);
    expect(mountPathsConflict('/mnt', '/mnt2')).toBe(false);
    expect(storedMounts([
      'notes',
      { folder: 'src', path: '/work/' },
      { folder: 'bad', path: '/' },
      { folder: 'nested', path: '/work/src' },
      'a/b',
    ])).toEqual([
      { folder: 'notes', path: '/mnt/notes' },
      { folder: 'src', path: '/work' },
    ]);
  });

  it('leaves a mounted guest filesystem out of /mnt', () => {
    expect(mountableFolderNames([
      { name: 'notes', type: 'memory' },
      { name: 'test', type: 'linux-guest' },
      { name: 'a/b', type: 'memory' },
    ])).toEqual(['notes']);
  });
});

describe('DocksFs', () => {
  it('lists, reads, writes, and reports a missing path', async () => {
    const fs = new DocksFs(folder());
    expect((await fs.getattr('/')).type).toBe('dir');

    await expect(fs.getattr('/missing')).rejects.toMatchObject({ code: 'ENOENT' });

    const created = await fs.create('/notes.txt');
    expect(await created.write?.(0, new TextEncoder().encode('hello'))).toBe(5);
    await created.close?.();

    const opened = await fs.open('/notes.txt', flags);
    expect(new TextDecoder().decode(await opened.read(0, 5))).toBe('hello');
    expect(await opened.read(8, 4)).toEqual(new Uint8Array());
    await opened.close?.();

    expect(await fs.readdir('/')).toEqual([{ name: 'notes.txt', type: 'file' }]);
    expect((await fs.getattr('/notes.txt')).size).toBe(5);
  });

  it('creates directories and refuses a missing parent', async () => {
    const fs = new DocksFs(folder());
    await fs.mkdir('/docs');
    await fs.mkdir('/docs/nested');
    expect(await fs.readdir('/docs')).toEqual([{ name: 'nested', type: 'dir' }]);
    await expect(fs.mkdir('/missing/child')).rejects.toMatchObject({ code: 'ENOENT' });
    await expect(fs.mkdir('/docs')).rejects.toMatchObject({ code: 'EEXIST' });
  });

  it('renames within a directory and across directories', async () => {
    const root = folder();
    const fs = new DocksFs(root);
    const created = await fs.create('/old.txt');
    await created.write?.(0, new TextEncoder().encode('moved'));
    await created.close?.();
    await fs.rename('/old.txt', '/new.txt');
    await expect(fs.getattr('/old.txt')).rejects.toMatchObject({ code: 'ENOENT' });

    const renamed = await root.getResource('new.txt');
    expect(renamed).toBeInstanceOf(File);
    expect(await text(renamed as File)).toBe('moved');

    await fs.mkdir('/dest');
    await fs.rename('/new.txt', '/dest/new.txt');
    const nested = await root.getResource('dest/new.txt');
    expect(nested).toBeInstanceOf(File);
    expect(await text(nested as File)).toBe('moved');
  });

  it('deletes files and refuses a non-empty directory', async () => {
    const fs = new DocksFs(folder());
    await fs.mkdir('/docs');
    await fs.create('/docs/a.txt');
    await expect(fs.remove('/docs', true)).rejects.toMatchObject({ code: 'ENOTEMPTY' });
    await expect(fs.remove('/docs/a.txt', true)).rejects.toMatchObject({ code: 'ENOTDIR' });
    await fs.remove('/docs/a.txt', false);
    await fs.remove('/docs', true);
    await expect(fs.getattr('/docs')).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('truncates through setattr and keeps mode unstored', async () => {
    const fs = new DocksFs(folder());
    const created = await fs.create('/notes.txt');
    await created.write?.(0, new TextEncoder().encode('abcdef'));
    await created.close?.();
    await fs.setattr('/notes.txt', { mode: 0o777, uid: 0, size: 3 });
    const attr = await fs.getattr('/notes.txt');
    expect(attr.size).toBe(3);
    expect(attr.mode).toBe(0o644);
    const opened = await fs.open('/notes.txt', flags);
    expect(new TextDecoder().decode(await opened.read(0, 10))).toBe('abc');
  });

  it('surfaces the errno code', async () => {
    const fs = new DocksFs(folder());
    await fs.mkdir('/docs');
    await expect(fs.open('/docs', flags)).rejects.toSatisfy((error: unknown) => codeOf(error) === 'EISDIR');
  });
});
