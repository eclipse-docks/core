/** A workspace folder name that can be mounted into a guest. */
export function mountNameAllowed(name: string): boolean {
  if (!name || name === '.' || name === '..') return false;
  if (name.includes('/') || name.includes('\0')) return false;
  return true;
}

/** A workspace folder attached at a guest path. */
export interface FolderMount {
  folder: string;
  path: string;
}

/** The guest path unkernel accepts, or undefined when it is not an absolute path it can mount. */
export function guestMountPath(input: string): string | undefined {
  const path = input.trim();
  if (!path.startsWith('/') || /[\0,]/.test(path)) return undefined;
  const parts = path.split('/').filter((part) => part && part !== '.');
  if (!parts.length || parts.includes('..')) return undefined;
  return `/${parts.join('/')}`;
}

/** Where a folder lands when the user has not chosen a path. */
export function defaultGuestMountPath(folder: string): string {
  return guestMountPath(`/mnt/${folder}`) ?? '/mnt';
}

/** True when two mount points are the same path or one is inside the other. */
export function mountPathsConflict(left: string, right: string): boolean {
  if (left === right) return true;
  const shorter = left.length <= right.length ? left : right;
  const longer = left.length <= right.length ? right : left;
  return longer.startsWith(`${shorter}/`);
}

/** Reads saved mounts, including a folder name from before paths were stored. */
export function storedMounts(value: unknown): FolderMount[] {
  if (!Array.isArray(value)) return [];
  const mounts: FolderMount[] = [];
  for (const item of value) {
    const mount = storedMount(item);
    if (!mount || mounts.some((kept) => mountPathsConflict(kept.path, mount.path))) continue;
    mounts.push(mount);
  }
  return mounts;
}

function storedMount(value: unknown): FolderMount | undefined {
  if (typeof value === 'string') {
    if (!mountNameAllowed(value)) return undefined;
    const path = guestMountPath(`/mnt/${value}`);
    return path ? { folder: value, path } : undefined;
  }
  if (!value || typeof value !== 'object') return undefined;
  const record = value as { folder?: unknown; path?: unknown };
  if (typeof record.folder !== 'string' || !mountNameAllowed(record.folder)) return undefined;
  const path = typeof record.path === 'string' ? guestMountPath(record.path) : undefined;
  return path ? { folder: record.folder, path } : undefined;
}
