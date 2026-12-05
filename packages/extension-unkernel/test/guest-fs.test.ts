import { describe, expect, it } from 'vitest';
import { parseGuestListing, parseGuestStat } from '../src/guest-fs';

function line(kind: 'd' | 'f', size: number, name: string): string {
  return `${kind} ${size} ${Buffer.from(name).toString('base64')}`;
}

describe('guest filesystem listing', () => {
  it('reads directory entries, including names with spaces', () => {
    const text = [line('d', 0, 'etc'), line('f', 12, 'my file'), '', 'junk'].join('\n');
    expect(parseGuestListing(text)).toEqual([
      { kind: 'dir', size: 0, name: 'etc' },
      { kind: 'file', size: 12, name: 'my file' },
    ]);
  });

  it('drops a newline that the guest encoded with the name', () => {
    expect(parseGuestListing('d 0 YmluCg==')).toEqual([{ kind: 'dir', size: 0, name: 'bin' }]);
  });

  it('drops names that are not a single path segment', () => {
    expect(parseGuestListing(line('f', 1, '../etc'))).toEqual([]);
    expect(parseGuestListing(line('f', 1, 'a/b'))).toEqual([]);
  });

  it('reads a stat result', () => {
    expect(parseGuestStat('d\n')).toEqual({ kind: 'dir', size: 0 });
    expect(parseGuestStat('f\n48\n')).toEqual({ kind: 'file', size: 48 });
    expect(parseGuestStat('missing\n')).toBeNull();
  });
});
