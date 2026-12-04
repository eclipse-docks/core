import { createWriteStream } from 'node:fs';
import { copyFile, mkdir, rename, stat } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import type { ReadableStream as WebReadableStream } from 'node:stream/web';
import { pipeline } from 'node:stream/promises';

export const DISTRO_FILES = ['alpine.erofs', 'debian.erofs'] as const;

export function distroReleaseUrl(version: string, file: string): string {
  return `https://github.com/pithings/unkernel/releases/download/v${version}/${file}`;
}

async function fileSize(file: string): Promise<number> {
  try {
    return (await stat(file)).size;
  } catch {
    return 0;
  }
}

async function download(url: string, destination: string): Promise<void> {
  const response = await fetch(url);
  if (!response.ok || !response.body) {
    throw new Error(`Failed to download ${url}: ${response.status}`);
  }
  await mkdir(path.dirname(destination), { recursive: true });
  const partial = `${destination}.partial`;
  await pipeline(
    Readable.fromWeb(response.body as WebReadableStream),
    createWriteStream(partial),
  );
  await rename(partial, destination);
}

/** Copy the published Alpine and Debian disks into `<outDir>/unkernel/` so a static host can serve them. */
export async function publishDistroImages(outDir: string, cacheDir: string, version: string): Promise<void> {
  const destinationDir = path.join(outDir, 'unkernel');
  await mkdir(destinationDir, { recursive: true });
  for (const file of DISTRO_FILES) {
    const cached = path.join(cacheDir, 'unkernel-distro', version, file);
    if (await fileSize(cached) === 0) await download(distroReleaseUrl(version, file), cached);
    await copyFile(cached, path.join(destinationDir, file));
  }
}
