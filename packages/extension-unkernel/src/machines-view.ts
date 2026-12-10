import {
  DocksPart,
  TOPIC_WORKSPACE_CHANGED,
  TOPIC_WORKSPACE_CONNECTED,
  confirmDialog,
  renderDropdownItem,
  subscribe,
  unsubscribe,
} from '@eclipse-docks/core';
import {
  css,
  html,
  nothing,
  customElement,
  state,
  createRef,
  ref,
  type PropertyValues,
} from '@eclipse-docks/core/externals/lit';
import { terminalService } from '@eclipse-docks/extension-terminal/api';
import { connectedFolderNames } from './connected-folder';
import { isMachineFilesystemMounted, mountMachineFilesystem, unmountMachineFilesystem } from './guest-workspace';
import { linuxService, type LinuxMachine, type MachineState } from './linux-service';
import { askMountFolder, askNewMachine } from './machine-dialogs';
import { LINUX_PROFILE_ID } from './unkernel-session';
import { t } from './strings';

type MachineNode = { kind: 'machine'; id: string };
type MountNode = { kind: 'mount'; machineId: string; path: string };
type Selection = MachineNode | MountNode;

type TreeItem = HTMLElement & { getAttribute(name: string): string | null };

function stateLabel(state: MachineState): string {
  if (state === 'running') return t.STATE_RUNNING;
  if (state === 'booting') return t.STATE_BOOTING;
  return t.STATE_STOPPED;
}

function stateVariant(state: MachineState): 'danger' | 'success' | 'neutral' {
  if (state === 'stopped') return 'danger';
  if (state === 'running') return 'success';
  return 'neutral';
}

function selectionFromItem(item: TreeItem): Selection | null {
  const kind = item.getAttribute('data-kind');
  if (kind === 'machine') {
    const id = item.getAttribute('data-id');
    return id ? { kind: 'machine', id } : null;
  }
  if (kind === 'mount') {
    const machineId = item.getAttribute('data-machine');
    const path = item.getAttribute('data-path');
    if (!machineId || !path) return null;
    return { kind: 'mount', machineId, path };
  }
  return null;
}

@customElement('docks-machines-view')
export class DocksMachinesView extends DocksPart {
  @state()
  private selection: Selection | null = null;

  protected scrollMode: 'scroller' | 'native' | 'none' = 'native';

  private treeRef = createRef<HTMLElement>();
  private expanded = new Set<string>();
  private readonly onMachinesChanged = () => this.requestUpdate();
  private workspaceTokens: string[] = [];
  private treeMenuAbort: AbortController | null = null;

  connectedCallback(): void {
    super.connectedCallback();
    linuxService.addChangeListener(this.onMachinesChanged);
    this.workspaceTokens = [
      subscribe(TOPIC_WORKSPACE_CONNECTED, () => void this.refreshMounts()),
      subscribe(TOPIC_WORKSPACE_CHANGED, () => void this.refreshMounts()),
    ];
    void this.load();
  }

  disconnectedCallback(): void {
    linuxService.removeChangeListener(this.onMachinesChanged);
    for (const token of this.workspaceTokens) unsubscribe(token);
    this.workspaceTokens = [];
    this.treeMenuAbort?.abort();
    super.disconnectedCallback();
  }

  protected updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);
    this.attachTreeContextMenuSync();
  }

  protected renderToolbar() {
    const machine = this.selectedMachine();
    const stopped = machine?.state === 'stopped';
    const active = machine?.state === 'running' || machine?.state === 'booting';
    return html`
      <docks-command icon="plus" title=${t.NEW} .action=${() => void this.create()}></docks-command>
      <docks-command
        icon="terminal"
        title=${t.ATTACH_TERMINAL}
        ?disabled=${!machine}
        .action=${() => void this.attach()}
      ></docks-command>
      <docks-command
        icon="play"
        title=${t.START}
        ?disabled=${!stopped}
        .action=${() => void this.start()}
      ></docks-command>
      <docks-command
        icon="folder-plus"
        title=${t.MOUNT_FOLDER}
        ?disabled=${!machine}
        .action=${() => void this.mount()}
      ></docks-command>
      <docks-command
        icon="power-off"
        title=${t.STOP}
        ?disabled=${!active}
        .action=${() => void this.stop()}
      ></docks-command>
      <docks-command
        icon="trash"
        title=${t.DELETE}
        ?disabled=${!stopped}
        .action=${() => void this.deleteSelected()}
      ></docks-command>
    `;
  }

  protected renderContextMenu() {
    const machine = this.selectedMachine();
    if (!machine || !this.selection) return nothing;
    if (this.selection.kind === 'mount') {
      return renderDropdownItem({
        icon: 'eject',
        label: t.UNMOUNT,
        action: () => void this.unmount(),
      });
    }
    const stopped = machine.state === 'stopped';
    const active = machine.state === 'running' || machine.state === 'booting';
    const filesystem = isMachineFilesystemMounted(machine.id);
    return html`
      ${renderDropdownItem({ icon: 'terminal', label: t.ATTACH_TERMINAL, action: () => void this.attach() })}
      ${renderDropdownItem({ icon: 'folder-plus', label: t.MOUNT_FOLDER, action: () => void this.mount() })}
      ${renderDropdownItem({
        icon: filesystem ? 'eject' : 'hard-drive',
        label: filesystem ? t.UNMOUNT_FILESYSTEM : t.MOUNT_FILESYSTEM,
        disabled: machine.state !== 'running',
        action: () => void this.mountFilesystem(),
      })}
      ${renderDropdownItem({ icon: 'play', label: t.START, disabled: !stopped, action: () => void this.start() })}
      ${renderDropdownItem({ icon: 'power-off', label: t.STOP, disabled: !active, action: () => void this.stop() })}
      ${renderDropdownItem({ icon: 'trash', label: t.DELETE, disabled: !stopped, action: () => void this.deleteSelected() })}
    `;
  }

  protected renderContent() {
    const machines = linuxService.machines();
    return html`
      <div ${ref(this.treeRef)}>
        <wa-tree selection="single" @wa-selection-change=${this.nobubble((event: Event) => this.onSelection(event))}>
          ${machines.map((machine) => this.renderMachine(machine))}
        </wa-tree>
      </div>
    `;
  }

  static styles = css`
    .tree-item-rows {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: var(--wa-space-2xs);
      min-width: 0;
      width: 100%;
    }

    .tree-item-label-row {
      min-width: 0;
    }

    .tree-item-detail-row {
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
      overflow-wrap: anywhere;
    }

    .tree-label {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
    }

    .tree-label-text {
      white-space: nowrap;
    }

    .tree-mount {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      column-gap: 0.4rem;
      row-gap: 0.1rem;
      min-width: 0;
      max-width: 100%;
    }

    .tree-mount-folder {
      font-weight: var(--wa-font-weight-semibold, 600);
      color: var(--wa-color-success-on-quiet);
    }

    .tree-mount-target {
      display: inline-flex;
      align-items: baseline;
      gap: 0.3rem;
      min-width: 0;
      max-width: 100%;
    }

    .tree-mount-arrow {
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-s);
    }

    .tree-mount-path {
      min-width: 0;
      font-family: var(--wa-font-family-code, ui-monospace, monospace);
      font-size: var(--wa-font-size-s);
      color: var(--wa-color-brand-on-quiet);
      overflow-wrap: anywhere;
    }

    .tree-tag {
      font-size: var(--wa-font-size-xs);
    }

    .tree-item-error-text {
      font-size: var(--wa-font-size-s);
      line-height: var(--wa-line-height-normal);
      color: var(--wa-color-danger-text, #c62828);
      white-space: pre-wrap;
    }
  `;

  private tag(label: string, variant: 'neutral' | 'danger' | 'success' = 'neutral') {
    return html`<wa-badge class="tree-tag" appearance="outlined" variant=${variant}>${label}</wa-badge>`;
  }

  private renderMachine(machine: LinuxMachine) {
    const id = machine.id;
    const selected = this.selection?.kind === 'machine' && this.selection.id === id;
    const image = machine.imageLabel;
    return html`
      <wa-tree-item
        data-kind="machine"
        data-id=${id}
        ?expanded=${this.expanded.has(id)}
        ?selected=${selected}
        @wa-expand=${() => this.expanded.add(id)}
        @wa-collapse=${() => this.expanded.delete(id)}
        @dblclick=${this.nobubble((event: Event) => {
          const next = selectionFromItem(event.currentTarget as TreeItem);
          if (next) this.selection = next;
          void this.attach();
        })}
      >
        <div class="tree-item-rows">
          <div class="tree-item-label-row">
            <span class="tree-label">
              <span class="tree-label-text">${machine.name}</span>
              ${this.tag(image)}
              ${this.tag(stateLabel(machine.state), stateVariant(machine.state))}
            </span>
          </div>
          ${machine.error ? html`<div class="tree-item-detail-row tree-item-error-text">${machine.error}</div>` : nothing}
        </div>
        ${machine.mounts.map((mount) => this.renderMount(machine, mount))}
      </wa-tree-item>
    `;
  }

  private renderMount(machine: LinuxMachine, mount: LinuxMachine['mounts'][number]) {
    const selected = this.selection?.kind === 'mount'
      && this.selection.machineId === machine.id
      && this.selection.path === mount.path;
    const missing = machine.absentMounts.includes(mount.path);
    return html`
      <wa-tree-item
        data-kind="mount"
        data-machine=${machine.id}
        data-path=${mount.path}
        ?selected=${selected}
        @dblclick=${this.nobubble(() => undefined)}
      >
        <div class="tree-item-rows">
          <div class="tree-item-label-row">
            <span class="tree-mount">
              <span class="tree-mount-folder">${mount.folder}</span>
              <span class="tree-mount-target">
                <span class="tree-mount-arrow">→</span>
                <span class="tree-mount-path">${mount.path}</span>
              </span>
              ${missing ? this.tag(String(t.MISSING_FOLDER)) : nothing}
            </span>
          </div>
        </div>
      </wa-tree-item>
    `;
  }

  private async load(): Promise<void> {
    await linuxService.ready();
    await this.refreshMounts();
  }

  private async refreshMounts(): Promise<void> {
    await linuxService.refreshMounts();
  }

  private selectedMachine(): LinuxMachine | undefined {
    if (!this.selection) return undefined;
    const id = this.selection.kind === 'machine' ? this.selection.id : this.selection.machineId;
    return linuxService.machine(id);
  }

  private onSelection(event: Event): void {
    const detail = (event as CustomEvent<{ selection?: TreeItem[] }>).detail;
    const item = detail?.selection?.[0];
    this.selection = item ? selectionFromItem(item) : null;
  }

  private syncContextMenuTarget = (event: Event): void => {
    const item = (event.target as HTMLElement | null)?.closest('wa-tree-item') as TreeItem | null;
    if (!item) return;
    const next = selectionFromItem(item);
    if (!next) return;
    this.selection = next;
  };

  private attachTreeContextMenuSync(): void {
    this.treeMenuAbort?.abort();
    const tree = this.treeRef.value?.querySelector('wa-tree');
    if (!tree) return;
    this.treeMenuAbort = new AbortController();
    tree.addEventListener('contextmenu', this.syncContextMenuTarget, {
      capture: true,
      signal: this.treeMenuAbort.signal,
    });
  }

  private async create(): Promise<void> {
    const input = await askNewMachine();
    if (!input) return;
    const machine = await linuxService.create(input.name, input.image, input.hardware);
    this.selection = { kind: 'machine', id: machine.id };
  }

  private async attach(): Promise<void> {
    const machine = this.selectedMachine();
    if (!machine) return;
    await terminalService.createTerminal({
      profileId: LINUX_PROFILE_ID,
      name: machine.name,
      env: { machineId: machine.id },
    });
  }

  private async start(): Promise<void> {
    const machine = this.selectedMachine();
    if (!machine || machine.state !== 'stopped') return;
    await linuxService.start(machine.id).catch(() => undefined);
  }

  private async stop(): Promise<void> {
    const machine = this.selectedMachine();
    if (!machine) return;
    await linuxService.stop(machine.id);
  }

  private async mountFilesystem(): Promise<void> {
    const machine = this.selectedMachine();
    if (!machine || machine.state !== 'running') return;
    const action = isMachineFilesystemMounted(machine.id)
      ? unmountMachineFilesystem(machine.id)
      : mountMachineFilesystem(machine.id);
    await action.catch(() => undefined);
    this.requestUpdate();
  }

  private async mount(): Promise<void> {
    const machine = this.selectedMachine();
    if (!machine) return;
    const chosen = await askMountFolder(
      await connectedFolderNames(),
      machine.mounts.map((mount) => mount.path),
    );
    if (!chosen) return;
    await linuxService.mountFolder(machine.id, chosen.folder, chosen.path).catch(() => undefined);
  }

  private async unmount(): Promise<void> {
    if (this.selection?.kind !== 'mount') return;
    const id = this.selection.machineId;
    const path = this.selection.path;
    await linuxService.unmountFolder(id, path).catch(() => undefined);
    const machine = linuxService.machine(id);
    if (this.selection?.kind === 'mount' && machine && !machine.mounts.some((mount) => mount.path === path)) {
      this.selection = { kind: 'machine', id };
    }
  }

  private async deleteSelected(): Promise<void> {
    const machine = this.selectedMachine();
    if (!machine || machine.state !== 'stopped') return;
    const confirmed = await confirmDialog(t.DELETE_CONFIRM({ name: machine.name }));
    if (!confirmed) return;
    const id = machine.id;
    await linuxService.delete(id);
    if (this.selection && (this.selection.kind === 'machine' ? this.selection.id : this.selection.machineId) === id) {
      this.selection = null;
    }
  }
}
