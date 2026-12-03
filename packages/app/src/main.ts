import { TOOLBAR_MAIN, appLoaderService, contributionRegistry, type HTMLContribution } from '@eclipse-docks/core';
import { html } from '@eclipse-docks/core/externals/lit';
import { fetchReleases } from "@eclipse-docks/extension-github-service";

import './eclipse-hosted-services';
import './dashboard-layout';

contributionRegistry.registerContribution(TOOLBAR_MAIN, {
  label: "Eclipse Docks",
  slot: "start",
  component: () => html`
    <div
      style="
        display: inline-flex;
        align-items: center;
        gap: var(--wa-space-s);
        padding: 0 var(--wa-space-s);
      "
    >
      <img
        src="/logo-loading.svg"
        alt="Eclipse Docks"
        style="display: block; height: 28px; width: auto;"
      />
    </div>
  `,
} as HTMLContribution);

const appRoot = document.getElementById('app-root') ?? document.body;
appLoaderService.registerApp(
  {
    name: 'Eclipse Docks',
    description: 'Eclipse Docks demo app with default extensions.',
    metadata: {
      github: {
        owner: 'eclipse-docks',
        repo: 'core',
      },
    },
    releaseHistory: fetchReleases,
    extensions: [
      '@eclipse-docks/extension-pwa',
      '@eclipse-docks/extension-command-palette',
      '@eclipse-docks/extension-terminal',
      '@eclipse-docks/extension-unkernel',
      '@eclipse-docks/extension-notebook',
      '@eclipse-docks/extension-python-runtime',
      '@eclipse-docks/extension-canvas',
      '@eclipse-docks/extension-catalog',
      '@eclipse-docks/extension-md-editor',
      '@eclipse-docks/extension-plain-editor',
      '@eclipse-docks/extension-media-viewer',
      '@eclipse-docks/extension-settings-tree',
      '@eclipse-docks/extension-memory-usage',
      '@eclipse-docks/extension-ai-system',
      '@eclipse-docks/extension-dataviewer'
    ],
  },
  { autoStart: true, hostConfig: true, container: appRoot },
);
