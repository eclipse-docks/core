/** A connection name that can be a single path segment under /mnt. */
export function mountNameAllowed(name: string): boolean {
  if (!name || name === '.' || name === '..') return false;
  if (name.includes('/') || name.includes('\0')) return false;
  return true;
}

export function guestMountPath(name: string): string {
  return `/mnt/${name}`;
}
