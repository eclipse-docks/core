export type DistroId = 'alpine' | 'debian';

declare const __ECLIPSE_DOCKS_UNKERNEL_BASE__: string;

function pageBase(): string {
  try {
    const base = __ECLIPSE_DOCKS_UNKERNEL_BASE__;
    if (typeof base === 'string' && base.length > 0) return base;
  } catch {
    // The app build replaces the name above. Tests and the library build do not.
  }
  return '/';
}

function unkernelPath(rest: string): string {
  const base = pageBase();
  const prefix = base.endsWith('/') ? base : `${base}/`;
  return `${prefix}unkernel/${rest}`;
}

export function distroUrl(distro: DistroId): string {
  return unkernelPath(`${distro}.erofs`);
}

/** Absolute WebSocket URL of this page's Wisp endpoint. The kernel worker is a blob, so a relative URL does not resolve. */
export function wispServerUrl(): string {
  const url = new URL(unkernelPath('wisp/'), location.href);
  url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  return url.href;
}

export function diskName(id: string): string {
  return `docks-linux-${id}`;
}
