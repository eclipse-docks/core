import { appSettings } from '@eclipse-docks/core';
import { wispServerUrl } from './distro';
import { t } from './strings';

const WISP_SERVERS_PATH = 'unkernel.wispServers';

export function registerWispServerSetting(): void {
  appSettings.registerSchema({
    type: 'object',
    properties: {
      unkernel: {
        title: t.SETTINGS_LINUX,
        order: 40,
        type: 'object',
        properties: {
          wispServers: {
            type: 'array',
            title: t.WISP_SERVERS,
            description: t.WISP_SERVERS_DESC,
            items: { type: 'string' },
            default: [wispServerUrl()],
          },
        },
      },
    },
  });
}

/** The stored list, or the page's own Wisp server when that list is empty. */
export function resolveWispServers(stored: unknown, fallback: string): string[] {
  const servers = normalizeWispServers(stored);
  return servers.length > 0 ? servers : [fallback];
}

export async function wispServers(): Promise<string[]> {
  return resolveWispServers(await appSettings.getAt(WISP_SERVERS_PATH), wispServerUrl());
}

function normalizeWispServers(stored: unknown): string[] {
  if (!Array.isArray(stored)) return [];
  const seen = new Set<string>();
  const servers: string[] = [];
  for (const item of stored) {
    if (typeof item !== 'string') continue;
    const url = item.trim();
    if (!/^wss?:\/\//i.test(url) || seen.has(url)) continue;
    seen.add(url);
    servers.push(url);
  }
  return servers;
}
