import { html, render } from '@eclipse-docks/core/externals/lit';
import { linuxService } from './linux-service';
import { t } from './strings';

export interface NewMachineInput {
  name: string;
  image: string;
}

function mountDialog(host: HTMLElement): void {
  document.body.appendChild(host);
}

function removeDialog(host: HTMLElement): void {
  render(html``, host);
  host.remove();
}

export function askNewMachine(): Promise<NewMachineInput | null> {
  const host = document.createElement('div');
  mountDialog(host);
  const images = linuxService.bootImages();
  let image = images[0]?.name ?? '';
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
            <wa-input label=${t.NAME}></wa-input>
            <wa-select
              label=${t.DISTRO}
              .value=${image}
              @change=${(event: Event) => {
                const value = (event.target as { value?: string }).value ?? '';
                if (linuxService.bootImage(value)) image = value;
              }}
            >
              ${images.map((item) => html`<wa-option value=${item.name}>${item.label}</wa-option>`)}
            </wa-select>
            ${error ? html`<div style="color: var(--wa-color-danger-on-quiet);">${error}</div>` : ''}
          </div>
          <wa-button slot="footer" variant="neutral" @click=${() => finish(null)}>${t.CANCEL}</wa-button>
          <wa-button
            slot="footer"
            variant="brand"
            @click=${() => {
              const input = host.querySelector('wa-input') as { value?: string } | null;
              const trimmed = (input?.value ?? '').trim();
              if (!trimmed) {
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
              finish({ name: trimmed, image: chosen.name });
            }}
          >${t.CREATE}</wa-button>
        </wa-dialog>
      `, host);
      redrawing = false;
    };

    draw();
  });
}

export function askMountFolder(names: string[]): Promise<string | null> {
  const host = document.createElement('div');
  mountDialog(host);
  let settled = false;

  return new Promise((resolve) => {
    const finish = (value: string | null) => {
      if (settled) return;
      settled = true;
      removeDialog(host);
      resolve(value);
    };

    render(html`
      <wa-dialog open label=${t.MOUNT_TITLE} @wa-hide=${() => finish(null)}>
        <div style="display: flex; flex-direction: column; gap: var(--wa-space-xs); min-width: 16rem;">
          ${names.length === 0
            ? html`<div>${t.NO_FOLDERS}</div>`
            : names.map((name) => html`
                <wa-button variant="neutral" @click=${() => finish(name)}>${name}</wa-button>
              `)}
        </div>
        <wa-button slot="footer" variant="neutral" @click=${() => finish(null)}>${t.CANCEL}</wa-button>
      </wa-dialog>
    `, host);
  });
}
