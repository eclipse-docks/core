import { SIDEBAR_MAIN, contributionRegistry, registerLicenseAttribution } from '@eclipse-docks/core';
import { html } from '@eclipse-docks/core/externals/lit';
import { registerTerminalProfile } from '@eclipse-docks/extension-terminal/api';
import { distroUrl } from './distro';
import { linuxService } from './linux-service';
import { registerWispServerSetting } from './wisp-servers';
import './guest-workspace';
import './machines-view';
import { t } from './strings';
import { LINUX_PROFILE_ID, createLinuxSession } from './unkernel-session';

registerLicenseAttribution({
  name: 'attribution.unkernel',
  label: 'unkernel',
  ranking: 800,
  component: () => html`
    <p>Copyright (c) 2026 Pooya Parsa.</p>
    <p>
      <a href="https://github.com/pithings/unkernel" target="_blank" rel="noopener noreferrer">unkernel</a>
      is used under the
      <a href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener noreferrer">MIT License</a>
      and
      <a href="https://www.gnu.org/licenses/old-licenses/gpl-2.0.html" target="_blank" rel="noopener noreferrer"
        >GNU GPL v2</a
      >. See
      <a href="https://unkernel.dev/" target="_blank" rel="noopener noreferrer">unkernel.dev</a>.
    </p>
  `,
});

registerWispServerSetting();

linuxService.registerBootImage({ name: 'unkernel.image.alpine', label: 'Alpine', url: distroUrl('alpine') });
linuxService.registerBootImage({ name: 'unkernel.image.debian', label: 'Debian', url: distroUrl('debian') });

registerTerminalProfile({
  id: LINUX_PROFILE_ID,
  label: t.PROFILE_LABEL,
  icon: 'server',
  hidden: true,
  persist: false,
  create: (options) => createLinuxSession(options),
});

contributionRegistry.registerContribution(SIDEBAR_MAIN, {
  name: 'view.machines',
  label: t.VIEW_MACHINES,
  icon: 'server',
  component: (id: string) => html`<docks-machines-view id="${id}"></docks-machines-view>`,
});

window.addEventListener('pagehide', () => linuxService.stopAll());
