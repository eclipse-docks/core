import { describe, expect, it } from 'vitest';
import { resolveWispServers } from '../src/wisp-servers';

const page = 'wss://docks.example/unkernel/wisp/';

describe('wisp servers', () => {
  it('keeps websocket urls and drops the rest', () => {
    expect(resolveWispServers([
      ' wss://a.example/ ',
      'http://no.example/',
      '',
      'wss://a.example/',
      'ws://b.example/',
    ], page)).toEqual(['wss://a.example/', 'ws://b.example/']);
  });

  it('uses the page server when nothing valid is stored', () => {
    expect(resolveWispServers(undefined, page)).toEqual([page]);
    expect(resolveWispServers(['nope', ''], page)).toEqual([page]);
  });
});
