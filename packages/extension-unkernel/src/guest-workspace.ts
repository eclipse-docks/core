import { TOPIC_WORKSPACE_CONNECTED, subscribe, workspaceService, type Directory } from '@eclipse-docks/core';
import {
  GuestDirectory,
  parseGuestListing,
  parseGuestStat,
  type GuestAccess,
  type GuestEntry,
  type GuestNode,
} from './guest-fs';
import { LINUX_GUEST_FOLDER } from './connected-folder';
import { linuxService, type GuestExecOptions, type GuestSpawnOptions } from './linux-service';
import { t } from './strings';

const GUEST_TYPE = LINUX_GUEST_FOLDER;
const GUEST_PATH = '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin';

const STAT_SCRIPT = `
p=$1
if [ -d "$p" ]; then
  printf 'd\\n'
  exit 0
fi
if [ -f "$p" ]; then
  s=$(stat -L -c %s "$p" 2>/dev/null || echo 0)
  printf 'f\\n%s\\n' "$s"
  exit 0
fi
if [ -e "$p" ] || [ -L "$p" ]; then
  printf 'o\\n'
  exit 0
fi
printf 'missing\\n'
`;

const LIST_SCRIPT = `
d=$1
if [ ! -d "$d" ]; then
  echo "not a directory" >&2
  exit 1
fi
find "$d" -mindepth 1 -maxdepth 1 -exec sh -c '
  for f do
    if [ -d "$f" ]; then k=d; else k=f; fi
    s=0
    if [ -f "$f" ]; then s=$(stat -L -c %s "$f" 2>/dev/null || echo 0); fi
    n=$(printf %s "$(basename "$f")" | base64)
    printf "%s %s %s\\n" "$k" "$s" "$n"
  done
' _ {} +
`;

const READ_SCRIPT = `
if [ ! -f "$1" ]; then
  echo "not a file" >&2
  exit 2
fi
cat "$1"
`;

const roots = new Map<string, Directory>();

function guestCall(): GuestExecOptions {
  return { user: 'root', env: { PATH: GUEST_PATH }, boot: false };
}

function spawnCall(): GuestSpawnOptions {
  return { user: 'root', env: { PATH: GUEST_PATH }, boot: false };
}

function asText(value: string | Uint8Array): string {
  return typeof value === 'string' ? value : new TextDecoder().decode(value);
}

function asBytes(value: string | Uint8Array): Uint8Array {
  return typeof value === 'string' ? new TextEncoder().encode(value) : value;
}

function running(id: string): void {
  const machine = linuxService.machine(id);
  if (machine?.state === 'running') return;
  throw new Error(String(t.FILESYSTEM_STOPPED));
}

async function text(id: string, script: string, path: string): Promise<string> {
  running(id);
  const result = await linuxService.exec(id, 'sh', ['-c', script, 'sh', path], guestCall());
  if (result.exitCode !== 0) throw new Error(asText(result.stderr).trim() || 'guest command failed');
  return asText(result.stdout);
}

async function run(id: string, file: string, args: string[]): Promise<void> {
  running(id);
  const result = await linuxService.exec(id, file, args, guestCall());
  if (result.exitCode !== 0) throw new Error(asText(result.stderr).trim() || `${file} failed`);
}

async function collect(stream: ReadableStream<Uint8Array>): Promise<Uint8Array> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value?.byteLength) continue;
    chunks.push(value);
    length += value.byteLength;
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

function accessFor(id: string): GuestAccess {
  return {
    async stat(path: string): Promise<GuestNode | null> {
      return parseGuestStat(await text(id, STAT_SCRIPT, path));
    },
    async list(path: string): Promise<GuestEntry[]> {
      return parseGuestListing(await text(id, LIST_SCRIPT, path));
    },
    async read(path: string): Promise<Uint8Array> {
      running(id);
      const result = await linuxService.exec(id, 'sh', ['-c', READ_SCRIPT, 'sh', path], {
        ...guestCall(),
        encoding: 'buffer',
      });
      if (result.exitCode !== 0) throw new Error(asText(result.stderr).trim() || 'read failed');
      return asBytes(result.stdout);
    },
    async write(path: string, bytes: Uint8Array): Promise<void> {
      running(id);
      const proc = await linuxService.spawn(id, 'tee', { ...spawnCall(), args: [path] });
      const stdout = collect(proc.stdout);
      const stderr = collect(proc.stderr);
      const writer = proc.stdin.getWriter();
      try {
        if (bytes.byteLength > 0) await writer.write(bytes);
        await writer.close();
      } catch (error) {
        await proc.close().catch(() => undefined);
        throw error;
      }
      const [exit, , errBytes] = await Promise.all([proc.exited, stdout, stderr]);
      if (exit.type === 'exit' && exit.code === 0) return;
      throw new Error(new TextDecoder().decode(errBytes).trim() || 'write failed');
    },
    mkdir(path: string): Promise<void> {
      return run(id, 'mkdir', ['--', path]);
    },
    remove(path: string): Promise<void> {
      return run(id, 'rm', ['-rf', '--', path]);
    },
    move(from: string, to: string): Promise<void> {
      return run(id, 'mv', ['--', from, to]);
    },
  };
}

async function folderName(base: string): Promise<string> {
  const taken = new Set((await workspaceService.getFolders()).map((folder) => folder.name));
  if (!taken.has(base)) return base;
  let suffix = 2;
  while (taken.has(`${base} ${suffix}`)) suffix += 1;
  return `${base} ${suffix}`;
}

export function isMachineFilesystemMounted(id: string): boolean {
  return roots.has(id);
}

export async function mountMachineFilesystem(id: string): Promise<void> {
  if (roots.has(id)) return;
  const machine = linuxService.machine(id);
  if (machine?.state !== 'running') throw new Error(String(t.FILESYSTEM_STOPPED));
  await workspaceService.connectFolder({ linux: true, id });
}

export async function unmountMachineFilesystem(id: string): Promise<void> {
  const directory = roots.get(id);
  if (!directory) return;
  roots.delete(id);
  await workspaceService.disconnectFolder(directory);
}

workspaceService.registerContribution({
  type: GUEST_TYPE,
  name: 'Linux',
  ephemeral: true,
  canHandle(input: unknown): boolean {
    if (!input || typeof input !== 'object') return false;
    const record = input as { linux?: unknown; id?: unknown };
    return record.linux === true && typeof record.id === 'string';
  },
  async connect(input: { linux: true; id: string }): Promise<Directory> {
    const existing = roots.get(input.id);
    if (existing) return existing;
    const machine = linuxService.machine(input.id);
    if (machine?.state !== 'running') throw new Error(String(t.FILESYSTEM_STOPPED));
    const directory = new GuestDirectory(accessFor(input.id), '/', await folderName(machine.name));
    roots.set(input.id, directory);
    return directory;
  },
});

linuxService.addChangeListener(() => {
  for (const id of [...roots.keys()]) {
    if (linuxService.machine(id)?.state === 'running') continue;
    void unmountMachineFilesystem(id);
  }
});

subscribe(TOPIC_WORKSPACE_CONNECTED, () => {
  void workspaceService.getFolders().then((folders) => {
    const names = new Set(folders.map((folder) => folder.name));
    for (const [id, directory] of roots) {
      if (!names.has(directory.getName())) roots.delete(id);
    }
  });
});
