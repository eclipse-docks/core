export type DistroId = 'alpine' | 'debian';

function unkernelPath(rest: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const prefix = base.endsWith('/') ? base : `${base}/`;
  return `${prefix}unkernel/${rest}`;
}

export function distroUrl(distro: DistroId): string {
  return unkernelPath(`${distro}.erofs`);
}

/** Absolute WebSocket URL of the dev server's Wisp endpoint. The kernel worker is a blob, so a relative URL does not resolve. */
export function wispServerUrl(): string {
  const url = new URL(unkernelPath('wisp/'), location.href);
  url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  return url.href;
}

export function diskName(id: string): string {
  return `docks-linux-${id}`;
}
