import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { DISTRO_FILES, distroReleaseUrl, publishDistroImages } from '../src/distro-files';
import { distroUrl, wispServerUrl } from '../src/distro';

const roots: string[] = [];

afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
});

describe('distro files', () => {
  it('points a distro disk at the unkernel release', () => {
    expect(distroReleaseUrl('1.2.3', 'alpine.erofs')).toBe(
      'https://github.com/pithings/unkernel/releases/download/v1.2.3/alpine.erofs',
    );
  });

  it('copies cached disks into the production output', async () => {
    const root = await mkdtemp(path.join(tmpdir(), 'unkernel-distro-'));
    roots.push(root);
    const cache = path.join(root, 'cache');
    const out = path.join(root, 'out');
    for (const file of DISTRO_FILES) {
      const cached = path.join(cache, 'unkernel-distro', '1.2.3', file);
      await mkdir(path.dirname(cached), { recursive: true });
      await writeFile(cached, file);
    }
    await publishDistroImages(out, cache, '1.2.3');
    for (const file of DISTRO_FILES) {
      expect(await readFile(path.join(out, 'unkernel', file), 'utf8')).toBe(file);
    }
  });

  it('serves disks and Wisp under the page base', () => {
    expect(distroUrl('alpine')).toBe('/unkernel/alpine.erofs');
    expect(wispServerUrl()).toBe(`${location.protocol === 'https:' ? 'wss:' : 'ws:'}//${location.host}/unkernel/wisp/`);
  });
});
