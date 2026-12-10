import { html, render } from '@eclipse-docks/core/externals/lit';
import { DEFAULT_DISK_MIB, bootCpus, bootMemory, type BootImageHardware } from './boot-image';
import { linuxService } from './linux-service';
import { defaultGuestMountPath, guestMountPath, mountPathsConflict } from './mount-name';
import { t } from './strings';

export interface MountChoice {
  folder: string;
  path: string;
}

export interface NewMachineInput {
  name: string;
  image: string;
  hardware: BootImageHardware;
}

function mountDialog(host: HTMLElement): void {
  document.body.appendChild(host);
}

function removeDialog(host: HTMLElement): void {
  render(html``, host);
  host.remove();
}

function hardwareFor(imageId: string): BootImageHardware {
  const image = linuxService.bootImage(imageId);
  const memory = bootMemory(image);
  const initialMiB = image?.hardware?.initialMiB ?? memory.memoryMiB;
  return {
    initialMiB,
    maxMiB: image?.hardware?.maxMiB ?? initialMiB,
    cpus: bootCpus(image) ?? 1,
    diskMiB: image?.hardware?.diskMiB ?? DEFAULT_DISK_MIB,
  };
}

function fieldValue(host: ParentNode, field: string): string {
  const input = host.querySelector(`wa-input[data-field="${field}"]`) as { value?: string } | null;
  return input?.value?.trim() ?? '';
}

function wholeNumber(raw: string, minimum = 1): number | undefined {
  if (!/^\d+$/.test(raw)) return undefined;
  const value = Number(raw);
  return value >= minimum ? value : undefined;
}

export function askNewMachine(): Promise<NewMachineInput | null> {
  const host = document.createElement('div');
  mountDialog(host);
  const images = linuxService.bootImages();
  let image = images[0]?.name ?? '';
  let name = '';
  const starting = hardwareFor(image);
  let initial = String(starting.initialMiB ?? '');
  let maxRam = String(starting.maxMiB ?? '');
  let cpuCount = String(starting.cpus ?? '');
  let diskSize = String(starting.diskMiB ?? '');
  let error = '';
  let settled = false;
  let redrawing = false;

  return new Promise((resolve) => {
    const finish = (value: NewMachineInput | null) => {
      if (settled) return;
      settled = true;
      removeDialog(host);
      resolve(value);
    };

    const draw = () => {
      redrawing = true;
      render(html`
        <wa-dialog open label=${t.NEW_MACHINE} @wa-hide=${(event: Event) => {
          // The distro select emits wa-hide when its menu closes, and the event bubbles here.
          if (event.target !== event.currentTarget || redrawing) return;
          finish(null);
        }}>
          <div style="display: flex; flex-direction: column; gap: var(--wa-space-m); min-width: 18rem;">
            <wa-input
              data-field="name"
              label=${t.NAME}
              .value=${name}
              @input=${(event: Event) => { name = (event.target as { value?: string }).value ?? ''; }}
            ></wa-input>
            <wa-select
              label=${t.DISTRO}
              .value=${image}
              @change=${(event: Event) => {
                const value = (event.target as { value?: string }).value ?? '';
                if (!linuxService.bootImage(value) || value === image) return;
                image = value;
                const next = hardwareFor(image);
                initial = String(next.initialMiB ?? '');
                maxRam = String(next.maxMiB ?? '');
                cpuCount = String(next.cpus ?? '');
                diskSize = String(next.diskMiB ?? '');
                error = '';
                draw();
              }}
            >
              ${images.map((item) => html`<wa-option value=${item.name}>${item.label}</wa-option>`)}
            </wa-select>
            <wa-input
              data-field="initial"
              type="number"
              min="1"
              step="1"
              label=${t.INITIAL_RAM}
              hint=${t.MIB}
              .value=${initial}
              @input=${(event: Event) => { initial = (event.target as { value?: string }).value ?? ''; }}
            ></wa-input>
            <wa-input
              data-field="max"
              type="number"
              min="1"
              step="1"
              label=${t.MAX_RAM}
              hint=${t.MIB}
              .value=${maxRam}
              @input=${(event: Event) => { maxRam = (event.target as { value?: string }).value ?? ''; }}
            ></wa-input>
            <wa-input
              data-field="cpus"
              type="number"
              min="1"
              step="1"
              label=${t.CPUS}
              .value=${cpuCount}
              @input=${(event: Event) => { cpuCount = (event.target as { value?: string }).value ?? ''; }}
            ></wa-input>
            <wa-input
              data-field="disk"
              type="number"
              min=${String(DEFAULT_DISK_MIB)}
              step="1024"
              label=${t.DISK}
              hint=${t.MIB}
              .value=${diskSize}
              @input=${(event: Event) => { diskSize = (event.target as { value?: string }).value ?? ''; }}
            ></wa-input>
            ${error ? html`<div style="color: var(--wa-color-danger-on-quiet);">${error}</div>` : ''}
          </div>
          <wa-button slot="footer" variant="neutral" @click=${() => finish(null)}>${t.CANCEL}</wa-button>
          <wa-button
            slot="footer"
            variant="brand"
            @click=${() => {
              name = fieldValue(host, 'name');
              initial = fieldValue(host, 'initial');
              maxRam = fieldValue(host, 'max');
              cpuCount = fieldValue(host, 'cpus');
              diskSize = fieldValue(host, 'disk');
              if (!name) {
                error = String(t.NAME_REQUIRED);
                draw();
                return;
              }
              const select = host.querySelector('wa-select') as { value?: string } | null;
              const chosen = linuxService.bootImage(select?.value ?? '');
              if (!chosen) {
                error = String(t.NO_IMAGES);
                draw();
                return;
              }
              const initialMiB = wholeNumber(initial);
              const maxMiB = wholeNumber(maxRam);
              const cpus = wholeNumber(cpuCount);
              if (initialMiB === undefined || maxMiB === undefined) {
                error = String(t.RAM_INVALID);
                draw();
                return;
              }
              if (initialMiB > maxMiB) {
                error = String(t.RAM_ORDER);
                draw();
                return;
              }
              if (cpus === undefined) {
                error = String(t.CPUS_INVALID);
                draw();
                return;
              }
              const diskMiB = wholeNumber(diskSize, DEFAULT_DISK_MIB);
              if (diskMiB === undefined) {
                error = String(t.DISK_INVALID({ min: String(DEFAULT_DISK_MIB) }));
                draw();
                return;
              }
              finish({ name, image: chosen.name, hardware: { initialMiB, maxMiB, cpus, diskMiB } });
            }}
          >${t.CREATE}</wa-button>
        </wa-dialog>
      `, host);
      redrawing = false;
    };

    draw();
  });
}

export function askMountFolder(names: string[], taken: readonly string[]): Promise<MountChoice | null> {
  const host = document.createElement('div');
  mountDialog(host);
  let folder = names[0] ?? '';
  let path = folder ? defaultGuestMountPath(folder) : '';
  let error = '';
  let settled = false;
  let redrawing = false;

  return new Promise((resolve) => {
    const finish = (value: MountChoice | null) => {
      if (settled) return;
      settled = true;
      removeDialog(host);
      resolve(value);
    };

    const draw = () => {
      redrawing = true;
      render(html`
        <wa-dialog open label=${t.MOUNT_TITLE} @wa-hide=${(event: Event) => {
          if (event.target !== event.currentTarget || redrawing) return;
          finish(null);
        }}>
          <div style="display: flex; flex-direction: column; gap: var(--wa-space-m); min-width: 18rem;">
            ${names.length === 0
              ? html`<div>${t.NO_FOLDERS}</div>`
              : html`
                <wa-select
                  label=${t.FOLDER}
                  .value=${folder}
                  @change=${(event: Event) => {
                    const value = (event.target as { value?: string }).value ?? '';
                    if (!names.includes(value) || value === folder) return;
                    if (path === defaultGuestMountPath(folder)) path = defaultGuestMountPath(value);
                    folder = value;
                    error = '';
                    draw();
                  }}
                >
                  ${names.map((name) => html`<wa-option value=${name}>${name}</wa-option>`)}
                </wa-select>
                <wa-input
                  data-field="path"
                  label=${t.MOUNT_PATH}
                  hint=${t.MOUNT_PATH_HINT}
                  .value=${path}
                  @input=${(event: Event) => { path = (event.target as { value?: string }).value ?? ''; }}
                ></wa-input>
                ${error ? html`<div style="color: var(--wa-color-danger-on-quiet);">${error}</div>` : ''}
              `}
          </div>
          <wa-button slot="footer" variant="neutral" @click=${() => finish(null)}>${t.CANCEL}</wa-button>
          ${names.length === 0 ? '' : html`
            <wa-button
              slot="footer"
              variant="brand"
              @click=${() => {
                path = fieldValue(host, 'path');
                const select = host.querySelector('wa-select') as { value?: string } | null;
                const chosen = select?.value ?? '';
                if (!names.includes(chosen)) return;
                folder = chosen;
                const guestPath = guestMountPath(path);
                if (!guestPath) {
                  error = String(t.MOUNT_PATH_INVALID);
                  draw();
                  return;
                }
                if (taken.some((existing) => mountPathsConflict(existing, guestPath))) {
                  error = String(t.MOUNT_PATH_TAKEN);
                  draw();
                  return;
                }
                finish({ folder, path: guestPath });
              }}
            >${t.MOUNT}</wa-button>
          `}
        </wa-dialog>
      `, host);
      redrawing = false;
    };

    draw();
  });
}
