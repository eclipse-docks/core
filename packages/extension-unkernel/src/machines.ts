import { appSettings } from '@eclipse-docks/core';
import {
  BootError,
  DiskInUseError,
  OpfsUnavailableError,
  checkSupport,
  createKernel,
  resetDataDisk,
  type FsTree,
  type KernelHandle,
  type Pty,
  type Subprocess,
  type VsockListener,
} from 'unkernel';
import kernelUrl from 'unkernel/unkernel.wasm?url';
import { DEFAULT_DISK_MIB, bootCpus, bootDiskBytes, bootImage, bootMemory, canonicalImageId, hardwareProblem, storedHardware, type BootImageHardware } from './boot-image';
import { connectedFolder } from './connected-folder';
import { diskName } from './distro';
import { wispServers } from './wisp-servers';
import { DocksFs } from './docks-fs';
import {
  guestMountPath,
  mountNameAllowed,
  mountPathsConflict,
  storedMounts,
  type FolderMount,
} from './mount-name';
import { t } from './strings';

const SETTINGS_KEY = 'extension-unkernel.machines';
const DISK_VERSION = 'v1';
const POWEROFF_MS = 8000;
const SPAWN_ATTEMPTS = 40;

export interface MachineRecord {
  id: string;
  name: string;
  /** Name of the boot image this machine uses. */
  image: string;
  /** Hardware chosen for this machine. Omitted fields come from the boot image. */
  hardware?: BootImageHardware;
  mounts: FolderMount[];
}

export type MachineState = 'stopped' | 'booting' | 'running';

export interface GuestRunOptions {
  args?: readonly string[];
  cwd?: string;
  env?: Record<string, string>;
  user?: string | number;
  input?: string | Uint8Array;
  timeout?: number;
  signal?: AbortSignal;
  encoding?: 'utf8' | 'buffer';
  /** When false, fail if the machine is not already running. */
  boot?: boolean;
}

type Listener = () => void;

const machines = new Map<string, LinuxMachine>();
const listeners = new Set<Listener>();
let loading: Promise<void> | null = null;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function emit(): void {
  for (const listener of listeners) listener();
}

function readRecord(value: unknown): MachineRecord | null {
  if (!value || typeof value !== 'object') return null;
  const record = value as Partial<MachineRecord> & { distro?: unknown };
  if (typeof record.id !== 'string' || typeof record.name !== 'string') return null;
  const raw = typeof record.image === 'string' ? record.image : record.distro;
  const image = typeof raw === 'string' ? canonicalImageId(raw) : null;
  if (!image) return null;
  const mounts = storedMounts(record.mounts);
  const hardware = storedHardware(record.hardware);
  return { id: record.id, name: record.name, image, mounts, ...(hardware ? { hardware } : {}) };
}

async function save(): Promise<void> {
  const saved = [...machines.values()].map((machine) => machine.record);
  await appSettings.set(SETTINGS_KEY, { machines: saved });
}

async function load(): Promise<void> {
  const raw = await appSettings.get(SETTINGS_KEY);
  const list = raw && typeof raw === 'object' && Array.isArray((raw as { machines?: unknown }).machines)
    ? (raw as { machines: unknown[] }).machines
    : [];
  machines.clear();
  for (const item of list) {
    const record = readRecord(item);
    if (!record || machines.has(record.id)) continue;
    machines.set(record.id, new LinuxMachine(record));
  }
}

export function ensureMachines(): Promise<void> {
  if (!loading) {
    loading = load().catch((error) => {
      loading = null;
      throw error;
    });
  }
  return loading;
}

export function listMachines(): LinuxMachine[] {
  return [...machines.values()];
}

export function getMachine(id: string): LinuxMachine | undefined {
  return machines.get(id);
}

export function subscribeMachines(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export async function createMachine(name: string, image: string, hardware?: BootImageHardware): Promise<LinuxMachine> {
  await ensureMachines();
  const id = canonicalImageId(image);
  if (!id || !bootImage(id)) throw new Error(String(t.IMAGE_MISSING));
  const problem = hardwareProblem(hardware);
  if (problem === 'order') throw new Error(String(t.RAM_ORDER));
  if (problem === 'disk') throw new Error(String(t.DISK_INVALID({ min: String(DEFAULT_DISK_MIB) })));
  if (problem) throw new Error(String(t.HARDWARE_INVALID));
  const chosen = storedHardware(hardware);
  const machine = new LinuxMachine({
    id: crypto.randomUUID(),
    name,
    image: id,
    mounts: [],
    ...(chosen ? { hardware: chosen } : {}),
  });
  machines.set(machine.record.id, machine);
  await save();
  emit();
  return machine;
}

export async function deleteMachine(id: string): Promise<void> {
  await ensureMachines();
  const machine = machines.get(id);
  if (!machine || machine.state !== 'stopped') return;
  machines.delete(id);
  await save();
  emit();
  await removeDisk(diskName(id));
}

export function stopAllMachines(): void {
  for (const machine of machines.values()) void machine.stop();
}

function failureMessage(error: unknown): string {
  if (error instanceof BootError || error instanceof DiskInUseError || error instanceof Error) {
    return error.message;
  }
  return String(error);
}

function isOpfsUnavailable(error: unknown): boolean {
  return error instanceof OpfsUnavailableError;
}

function retrySpawn(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const code = (error as Error & { code?: string }).code;
  return code === 'ENODEV' || code === 'ETIMEDOUT' || code === 'ECONNREFUSED' || code === 'EAGAIN';
}

async function removeDisk(name: string): Promise<void> {
  await resetDataDisk({ name, backend: 'idb' }).catch(() => undefined);
  await removeOpfsDisk(name).catch(() => undefined);
}

async function removeOpfsDisk(name: string): Promise<void> {
  if (!navigator.storage?.getDirectory) return;
  const root = await navigator.storage.getDirectory();
  const kw = await root.getDirectoryHandle('kwdisk');
  await kw.removeEntry(`${name}-${DISK_VERSION}`, { recursive: true });
}

export class LinuxMachine {
  state: MachineState = 'stopped';
  error = '';
  progress = '';
  absentMounts: string[] = [];
  private vm: KernelHandle | null = null;
  private live = new Map<string, { unmount(): Promise<void> }>();
  private starting: Promise<void> | null = null;
  private abort: AbortController | null = null;

  constructor(readonly record: MachineRecord) {}

  private changed(): void {
    emit();
  }

  private async kernel(boot = true): Promise<KernelHandle> {
    if (boot) await this.start();
    if (this.state !== 'running' || !this.vm) throw new Error(this.error || String(t.MACHINE_STOPPED));
    return this.vm;
  }

  private async retrying<T>(run: (vm: KernelHandle) => Promise<T>, boot = true): Promise<T> {
    let last: unknown;
    for (let attempt = 0; attempt < SPAWN_ATTEMPTS; attempt += 1) {
      const vm = await this.kernel(boot);
      try {
        return await run(vm);
      } catch (error) {
        last = error;
        if (this.state !== 'running' || !retrySpawn(error)) break;
        await delay(250);
      }
    }
    throw last instanceof Error ? last : new Error(String(last ?? 'spawn failed'));
  }

  async start(): Promise<void> {
    if (this.state === 'running') return;
    if (this.starting) return this.starting;
    this.starting = this.boot().finally(() => {
      this.starting = null;
    });
    return this.starting;
  }

  async stop(): Promise<void> {
    if (this.state === 'booting') {
      this.abort?.abort();
      return;
    }
    const vm = this.vm;
    if (!vm) {
      this.state = 'stopped';
      this.changed();
      return;
    }
    try {
      await Promise.race([vm.exec('poweroff'), delay(POWEROFF_MS)]);
    } catch {
      // The guest may already be exiting.
    }
    try {
      await vm.stop();
    } catch {
      // stop() rejects once the kernel has already exited.
    }
  }

  spawnShell(cols: number, rows: number): Promise<Pty> {
    return this.retrying((vm) => vm.spawn(undefined, undefined, { cols, rows }));
  }

  spawnProcess(file: string, options: GuestRunOptions = {}): Promise<Subprocess> {
    return this.retrying((vm) => vm.spawn(file, options.args, {
      pty: false,
      cwd: options.cwd,
      env: options.env,
      user: options.user,
      signal: options.signal,
    }), options.boot !== false);
  }

  exec(file: string, args: readonly string[] = [], options: GuestRunOptions = {}) {
    const common = {
      cwd: options.cwd,
      env: options.env,
      user: options.user,
      input: options.input,
      signal: options.signal,
    };
    return this.retrying(async (vm) => {
      if (options.encoding === 'buffer') return vm.exec(file, [...args], { ...common, encoding: 'buffer' });
      return vm.exec(file, [...args], common);
    }, options.boot !== false);
  }

  connect(port: number, options: GuestRunOptions = {}) {
    return this.retrying((vm) => vm.connect(port, {
      timeout: options.timeout,
      signal: options.signal,
    }));
  }

  async listen(port: number): Promise<VsockListener> {
    const vm = await this.kernel();
    if (!vm.vsock) throw new Error('This machine has no host channel.');
    return vm.vsock.listen(port);
  }

  async mountFiles(path: string, files: FsTree): Promise<{ unmount(): Promise<void> }> {
    const vm = await this.kernel();
    const mounted = await vm.mount(path, files);
    return { unmount: () => mounted.unmount() };
  }

  async mountFolder(folderName: string, guestPath: string): Promise<void> {
    if (!mountNameAllowed(folderName)) return;
    const path = guestMountPath(guestPath);
    if (!path || this.record.mounts.some((mount) => mountPathsConflict(mount.path, path))) return;
    if (!await connectedFolder(folderName)) return;
    const mount: FolderMount = { folder: folderName, path };
    if (this.state === 'booting' && this.starting) await this.starting;
    if (this.vm && this.state === 'running') {
      try {
        await this.attachOne(this.vm, mount);
      } catch (error) {
        this.error = failureMessage(error);
        this.changed();
        return;
      }
    }
    this.record.mounts = [...this.record.mounts, mount];
    await save();
    this.changed();
  }

  async unmountFolder(path: string): Promise<void> {
    const handle = this.live.get(path) ?? this.vm?.mounts.get(path);
    if (handle) {
      try {
        await handle.unmount();
      } catch (error) {
        const code = error instanceof Error ? (error as Error & { code?: string }).code : undefined;
        this.error = code === 'EBUSY' ? t.UNMOUNT_BUSY : failureMessage(error);
        this.changed();
        return;
      }
      this.live.delete(path);
    }
    this.record.mounts = this.record.mounts.filter((mount) => mount.path !== path);
    this.absentMounts = this.absentMounts.filter((item) => item !== path);
    await save();
    this.changed();
  }

  async refreshAbsent(): Promise<void> {
    const absent: string[] = [];
    for (const mount of this.record.mounts) {
      if (!mountNameAllowed(mount.folder) || !await connectedFolder(mount.folder)) absent.push(mount.path);
    }
    this.absentMounts = absent;
    this.changed();
  }

  private async boot(): Promise<void> {
    this.state = 'booting';
    this.error = '';
    this.progress = '';
    this.changed();
    const support = await checkSupport();
    if (!support.ok) {
      this.fail(support.problems.join('\n'));
      throw new Error(this.error);
    }
    this.abort = new AbortController();
    try {
      const vm = await this.openKernel(this.abort.signal);
      if (this.abort.signal.aborted) {
        await vm.stop().catch(() => undefined);
        this.finishStopped();
        return;
      }
      this.vm = vm;
      await this.attachMounts(vm);
      if (this.abort.signal.aborted) {
        await vm.stop().catch(() => undefined);
        this.vm = null;
        this.live.clear();
        this.finishStopped();
        return;
      }
      this.state = 'running';
      this.drainConsole(vm);
      this.changed();
      void vm.exited.then(() => {
        if (this.vm !== vm) return;
        this.vm = null;
        this.live.clear();
        this.finishStopped();
      });
    } catch (error) {
      if (this.abort.signal.aborted) {
        this.finishStopped();
        return;
      }
      this.fail(failureMessage(error));
      throw error;
    }
  }

  private async openKernel(signal: AbortSignal): Promise<KernelHandle> {
    try {
      return await this.create(signal, 'opfs');
    } catch (error) {
      if (!isOpfsUnavailable(error) || signal.aborted) throw error;
      return this.create(signal, 'idb');
    }
  }

  private imageUrl(): string {
    const image = bootImage(this.record.image);
    if (!image) throw new Error(String(t.IMAGE_MISSING));
    return image.url;
  }

  private async create(
    signal: AbortSignal,
    backend: 'opfs' | 'idb',
  ): Promise<KernelHandle> {
    const image = bootImage(this.record.image);
    const servers = await wispServers();
    const memory = bootMemory(image, this.record.hardware);
    const cpus = bootCpus(image, this.record.hardware);
    const diskBytes = bootDiskBytes(image, this.record.hardware);
    return createKernel({
      worker: true,
      kernel: kernelUrl,
      distro: this.imageUrl(),
      memoryMiB: memory.memoryMiB,
      ...(memory.memoryFallbackMiB ? { memoryFallbackMiB: memory.memoryFallbackMiB } : {}),
      ...(cpus !== undefined ? { cpus } : {}),
      signal,
      net: {
        kind: 'net',
        backend: { kind: 'wisp', servers },
      },
      disks: [{
        kind: 'data',
        template: 'bundled',
        backend,
        name: diskName(this.record.id),
        ...(diskBytes !== undefined ? { size: diskBytes } : {}),
      }],
      onProgress: (progress) => {
        this.progress = progress.stage;
        this.changed();
      },
    });
  }

  private async attachMounts(vm: KernelHandle): Promise<void> {
    this.live.clear();
    const absent: string[] = [];
    for (const mount of [...this.record.mounts]) {
      if (this.abort?.signal.aborted) return;
      const folder = mountNameAllowed(mount.folder) ? await connectedFolder(mount.folder) : undefined;
      if (!folder) {
        absent.push(mount.path);
        continue;
      }
      try {
        await this.ensureMountPoint(vm, mount.path);
        this.live.set(mount.path, await vm.mount(mount.path, new DocksFs(folder)));
      } catch (error) {
        this.error = failureMessage(error);
      }
    }
    this.absentMounts = absent;
  }

  private async attachOne(vm: KernelHandle, mount: FolderMount): Promise<void> {
    const folder = mountNameAllowed(mount.folder) ? await connectedFolder(mount.folder) : undefined;
    if (!folder) {
      if (!this.absentMounts.includes(mount.path)) this.absentMounts = [...this.absentMounts, mount.path];
      return;
    }
    await this.ensureMountPoint(vm, mount.path);
    this.live.set(mount.path, await vm.mount(mount.path, new DocksFs(folder)));
    this.absentMounts = this.absentMounts.filter((item) => item !== mount.path);
  }

  private async ensureMountPoint(vm: KernelHandle, path: string): Promise<void> {
    const result = await vm.exec('mkdir', ['-p', '--', path], { user: 'root' });
    if (result.exitCode === 0) return;
    const detail = (result.stderr || result.stdout).trim();
    throw new Error(detail || `mkdir ${path} failed`);
  }

  private drainConsole(vm: KernelHandle): void {
    const reader = vm.output.getReader();
    void (async () => {
      try {
        while (true) {
          const { done } = await reader.read();
          if (done) break;
        }
      } catch {
        // The console stream ends with the kernel.
      }
    })();
  }

  private fail(message: string): void {
    this.error = message;
    this.vm = null;
    this.live.clear();
    this.finishStopped();
  }

  private finishStopped(): void {
    this.state = 'stopped';
    this.progress = '';
    this.changed();
  }
}
