import type { TerminalBackend, TerminalCreationOptions, TerminalDimensions } from '@eclipse-docks/extension-terminal/api';
import { linuxService, type GuestShell } from './linux-service';
import { t } from './strings';

export const LINUX_PROFILE_ID = 'terminal.linux';

export async function createLinuxSession(options?: TerminalCreationOptions): Promise<TerminalBackend> {
  await linuxService.ready();
  return new UnkernelSession(options?.env?.machineId);
}

class UnkernelSession implements TerminalBackend {
  private readonly machineId: string | undefined;
  private shell: GuestShell | null = null;
  private writes = new Set<(data: string) => void>();
  private readonly onMachineChanged = () => this.onMachine();
  private progress = '';
  private reportedStop = false;

  constructor(machineId: string | undefined) {
    this.machineId = machineId;
  }

  onDidWrite(callback: (data: string) => void): () => void {
    this.writes.add(callback);
    return () => this.writes.delete(callback);
  }

  async open(initialDimensions?: TerminalDimensions): Promise<void> {
    if (!this.machineId || !linuxService.machine(this.machineId)) {
      this.push(t.MACHINE_MISSING);
      return;
    }
    linuxService.addChangeListener(this.onMachineChanged);
    try {
      this.shell = await linuxService.shell(
        this.machineId,
        initialDimensions?.cols ?? 80,
        initialDimensions?.rows ?? 24,
      );
      void this.pump(this.shell);
    } catch (error) {
      const machine = linuxService.machine(this.machineId);
      const message = machine?.error || (error instanceof Error ? error.message : String(error));
      this.push(message ? `${message}\r\n` : t.MACHINE_STOPPED);
    }
  }

  handleInput(data: string): void {
    if (!this.shell) return;
    void this.shell.write(data);
  }

  setDimensions(dimensions: TerminalDimensions): void {
    this.shell?.resize(dimensions.cols, dimensions.rows);
  }

  async close(): Promise<void> {
    linuxService.removeChangeListener(this.onMachineChanged);
    const shell = this.shell;
    this.shell = null;
    if (!shell) return;
    await shell.close().catch(() => undefined);
  }

  private onMachine(): void {
    const machine = this.machineId ? linuxService.machine(this.machineId) : undefined;
    if (!machine) return;
    if (this.shell) {
      if (machine.state === 'stopped' && !this.reportedStop) {
        this.reportedStop = true;
        this.push(`\r\n${t.MACHINE_STOPPED}`);
      }
      return;
    }
    if (!machine.progress || machine.progress === this.progress) return;
    this.progress = machine.progress;
    this.push(`${t.BOOTING}: ${machine.progress}\r\n`);
  }

  private async pump(shell: GuestShell): Promise<void> {
    const reader = shell.output.getReader();
    const decoder = new TextDecoder();
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        if (value) this.push(decoder.decode(value, { stream: true }));
      }
      this.push(decoder.decode());
    } catch {
      // The pty closes when the tab or the machine goes away.
    } finally {
      reader.releaseLock();
    }
  }

  private push(data: string): void {
    if (!data) return;
    for (const write of this.writes) write(data);
  }
}
