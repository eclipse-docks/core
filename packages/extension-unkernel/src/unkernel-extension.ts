import { SIDEBAR_MAIN, contributionRegistry } from '@eclipse-docks/core';
import { html } from '@eclipse-docks/core/externals/lit';
import { registerTerminalProfile } from '@eclipse-docks/extension-terminal/api';
import { distroUrl } from './distro';
import { linuxService } from './linux-service';
import { registerWispServerSetting } from './wisp-servers';
import './guest-workspace';
import './machines-view';
import { t } from './strings';
import { LINUX_PROFILE_ID, createLinuxSession } from './unkernel-session';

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
