import { TOPIC_CONTRIBUTEIONS_CHANGED, subscribe as subscribeTopic } from '@eclipse-docks/core';
import type { GuestSocket as KernelSocket, Pty, Subprocess, VsockConnection } from 'unkernel';
import {
  UNKERNEL_IMAGES,
  bootImage,
  bootImages,
  registerBootImage,
  type BootImageContribution,
  type BootImageHardware,
} from './boot-image';
import {
  createMachine,
  deleteMachine,
  ensureMachines,
  getMachine,
  listMachines,
  stopAllMachines,
  subscribeMachines,
  type LinuxMachine as MachineRuntime,
  type MachineState,
} from './machines';
import type { FolderMount } from './mount-name';
import { t } from './strings';

export type { FolderMount };

export type { BootImageContribution, BootImageHardware, MachineState };

export interface LinuxMachine {
  readonly id: string;
  readonly name: string;
  readonly image: string;
  readonly imageLabel: string;
  readonly state: MachineState;
  readonly error: string;
  readonly progress: string;
  readonly mounts: readonly FolderMount[];
  readonly absentMounts: readonly string[];
}

export interface GuestSpawnOptions {
  args?: readonly string[];
  cwd?: string;
  env?: Record<string, string>;
  user?: string | number;
  signal?: AbortSignal;
  /** When false, fail if the machine is not already running. */
  boot?: boolean;
}

export interface GuestExit {
  type: 'exit' | 'signal' | 'closed' | 'lost';
  code?: number;
  signal?: number;
}

/** A guest program on pipes. Closing it leaves the machine running. */
export interface GuestProcess {
  readonly pid: number;
  readonly stdin: WritableStream<Uint8Array | string>;
  readonly stdout: ReadableStream<Uint8Array>;
  readonly stderr: ReadableStream<Uint8Array>;
  kill(signal?: string): void;
  close(): Promise<void>;
  readonly exited: Promise<GuestExit>;
}

export interface GuestExecOptions {
  cwd?: string;
  env?: Record<string, string>;
  user?: string | number;
  input?: string | Uint8Array;
  signal?: AbortSignal;
  encoding?: 'utf8' | 'buffer';
  /** When false, fail if the machine is not already running. */
  boot?: boolean;
}

export interface GuestExecResult {
  stdout: string | Uint8Array;
  stderr: string | Uint8Array;
  exitCode: number | null;
  signal: number | null;
}

export interface GuestConnectOptions {
  timeout?: number;
  signal?: AbortSignal;
}

/** A byte stream to the guest. `close` shuts both directions. */
export interface GuestSocket {
  readonly readable: ReadableStream<Uint8Array>;
  readonly writable: WritableStream<Uint8Array>;
  close(): Promise<void>;
  readonly closed: Promise<'closed' | 'reset'>;
}

/** Accepts guest connections to this host port (guest CID 2). */
export interface GuestListener {
  readonly port: number;
  accept(): Promise<GuestSocket | null>;
  close(): void;
}

export type GuestFile = string | Uint8Array | (() => string | Uint8Array);

export interface GuestFiles {
  [name: string]: GuestFile | GuestFiles;
}

export interface GuestMount {
  unmount(): Promise<void>;
}

/** A login shell on its own pty. */
export interface GuestShell {
  readonly output: ReadableStream<Uint8Array>;
  write(data: string): Promise<void>;
  resize(cols: number, rows: number): void;
  close(): Promise<void>;
}

export interface LinuxService {
  /** Load the saved machines. Resolves immediately once they are loaded. */
  ready(): Promise<void>;
  machines(): readonly LinuxMachine[];
  machine(id: string): LinuxMachine | undefined;
  addChangeListener(listener: () => void): void;
  removeChangeListener(listener: () => void): void;
  registerBootImage(image: BootImageContribution): void;
  bootImages(): readonly BootImageContribution[];
  bootImage(id: string): BootImageContribution | undefined;
  create(name: string, image: string, hardware?: BootImageHardware): Promise<LinuxMachine>;
  delete(id: string): Promise<void>;
  start(id: string): Promise<void>;
  stop(id: string): Promise<void>;
  stopAll(): void;
  /** Attach a connected workspace folder at `path` in the guest. */
  mountFolder(id: string, folder: string, path: string): Promise<void>;
  unmountFolder(id: string, path: string): Promise<void>;
  refreshMounts(): Promise<void>;
  /** Run `file` on stdin, stdout and stderr pipes. Boots the machine first. */
  spawn(id: string, file: string, options?: GuestSpawnOptions): Promise<GuestProcess>;
  exec(id: string, file: string, args?: readonly string[], options?: GuestExecOptions): Promise<GuestExecResult>;
  /** TCP to the guest's 127.0.0.1:`port`. */
  connect(id: string, port: number, options?: GuestConnectOptions): Promise<GuestSocket>;
  /** Listen for a guest program that connects to host port `port`. */
  listen(id: string, port: number): Promise<GuestListener>;
  /** Mount a file tree at `path` in the guest. */
  mount(id: string, path: string, files: GuestFiles): Promise<GuestMount>;
  shell(id: string, cols: number, rows: number): Promise<GuestShell>;
}

type Listener = () => void;

function describe(machine: MachineRuntime): LinuxMachine {
  return {
    id: machine.record.id,
    name: machine.record.name,
    image: machine.record.image,
    imageLabel: bootImage(machine.record.image)?.label ?? machine.record.image,
    state: machine.state,
    error: machine.error,
    progress: machine.progress,
    mounts: machine.record.mounts,
    absentMounts: machine.absentMounts,
  };
}

function guestExit(end: Awaited<Subprocess['ended']>): GuestExit {
  if (end.type === 'exit') return { type: 'exit', code: end.code };
  if (end.type === 'signal') return { type: 'signal', signal: end.signal };
  return { type: end.type };
}

function asProcess(proc: Subprocess): GuestProcess {
  return {
    pid: proc.pid,
    stdin: proc.stdin,
    stdout: proc.stdout,
    stderr: proc.stderr,
    kill: (signal) => proc.kill(signal),
    close: () => proc.close(),
    exited: proc.ended.then(guestExit),
  };
}

function asSocket(socket: KernelSocket | VsockConnection): GuestSocket {
  return {
    readable: socket.readable,
    writable: socket.writable as WritableStream<Uint8Array>,
    close: () => Promise.resolve(socket.close()),
    closed: socket.closed,
  };
}

function asShell(pty: Pty): GuestShell {
  return {
    output: pty.output,
    write: (data) => pty.write(data),
    resize: (cols, rows) => pty.resize(cols, rows),
    close: () => pty.close(),
  };
}

class LinuxMachines implements LinuxService {
  private readonly listeners = new Set<Listener>();

  constructor() {
    void ensureMachines().then(() => this.emit());
    subscribeMachines(() => this.emit());
    subscribeTopic(TOPIC_CONTRIBUTEIONS_CHANGED, (event) => {
      if (event?.target === UNKERNEL_IMAGES) this.emit();
    });
  }

  ready(): Promise<void> {
    return ensureMachines();
  }

  machines(): readonly LinuxMachine[] {
    return listMachines().map(describe);
  }

  machine(id: string): LinuxMachine | undefined {
    const machine = getMachine(id);
    return machine ? describe(machine) : undefined;
  }

  addChangeListener(listener: Listener): void {
    this.listeners.add(listener);
  }

  removeChangeListener(listener: Listener): void {
    this.listeners.delete(listener);
  }

  registerBootImage(image: BootImageContribution): void {
    registerBootImage(image);
  }

  bootImages(): readonly BootImageContribution[] {
    return bootImages();
  }

  bootImage(id: string): BootImageContribution | undefined {
    return bootImage(id);
  }

  async create(name: string, image: string, hardware?: BootImageHardware): Promise<LinuxMachine> {
    return describe(await createMachine(name, image, hardware));
  }

  delete(id: string): Promise<void> {
    return deleteMachine(id);
  }

  start(id: string): Promise<void> {
    return this.use(id, (machine) => machine.start());
  }

  stop(id: string): Promise<void> {
    return this.use(id, (machine) => machine.stop());
  }

  stopAll(): void {
    stopAllMachines();
  }

  mountFolder(id: string, folder: string, path: string): Promise<void> {
    return this.use(id, (machine) => machine.mountFolder(folder, path));
  }

  unmountFolder(id: string, path: string): Promise<void> {
    return this.use(id, (machine) => machine.unmountFolder(path));
  }

  async refreshMounts(): Promise<void> {
    await ensureMachines();
    await Promise.all(listMachines().map((machine) => machine.refreshAbsent()));
  }

  async spawn(id: string, file: string, options?: GuestSpawnOptions): Promise<GuestProcess> {
    const proc = await this.use(id, (machine) => machine.spawnProcess(file, options));
    return asProcess(proc);
  }

  exec(id: string, file: string, args?: readonly string[], options?: GuestExecOptions): Promise<GuestExecResult> {
    return this.use(id, async (machine) => {
      const result = await machine.exec(file, args, options);
      return {
        stdout: result.stdout,
        stderr: result.stderr,
        exitCode: result.exitCode,
        signal: result.signal,
      };
    });
  }

  async connect(id: string, port: number, options?: GuestConnectOptions): Promise<GuestSocket> {
    const socket = await this.use(id, (machine) => machine.connect(port, options));
    return asSocket(socket);
  }

  async listen(id: string, port: number): Promise<GuestListener> {
    const listener = await this.use(id, (machine) => machine.listen(port));
    return {
      port: listener.port,
      accept: async () => {
        const conn = await listener.accept();
        return conn ? asSocket(conn) : null;
      },
      close: () => listener.close(),
    };
  }

  mount(id: string, path: string, files: GuestFiles): Promise<GuestMount> {
    return this.use(id, (machine) => machine.mountFiles(path, files));
  }

  async shell(id: string, cols: number, rows: number): Promise<GuestShell> {
    return asShell(await this.use(id, (machine) => machine.spawnShell(cols, rows)));
  }

  private use<T>(id: string, run: (machine: MachineRuntime) => Promise<T>): Promise<T> {
    return this.runtime(id).then(run);
  }

  private async runtime(id: string): Promise<MachineRuntime> {
    await ensureMachines();
    const machine = getMachine(id);
    if (!machine) throw new Error(String(t.MACHINE_MISSING));
    return machine;
  }

  private emit(): void {
    for (const listener of this.listeners) listener();
  }
}

export const linuxService: LinuxService = new LinuxMachines();
