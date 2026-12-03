import { describe, expect, it } from 'vitest';
import {
  WISP_CLOSE_INVALID,
  openWispSession,
  type WispTcp,
  type WispTcpEvents,
} from '../src/wisp-session';

function packet(type: number, id: number, payload?: Uint8Array): Uint8Array {
  const bytes = new Uint8Array(5 + (payload?.length ?? 0));
  bytes[0] = type;
  new DataView(bytes.buffer).setUint32(1, id, true);
  if (payload?.length) bytes.set(payload, 5);
  return bytes;
}

function read(bytes: Uint8Array): { type: number; id: number; payload: Uint8Array } {
  return {
    type: bytes[0] ?? 0,
    id: new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(1, true),
    payload: bytes.subarray(5),
  };
}

function connect(host: string, port: number, streamType = 1): Uint8Array {
  const name = new TextEncoder().encode(host);
  const payload = new Uint8Array(3 + name.length);
  payload[0] = streamType;
  new DataView(payload.buffer).setUint16(1, port, true);
  payload.set(name, 3);
  return packet(1, 7, payload);
}

function harness() {
  const sent: Uint8Array[] = [];
  const opened: Array<{ host: string; port: number; events: WispTcpEvents; tcp: WispTcp & { writes: Uint8Array[]; ended: boolean; destroyed: boolean } }> = [];
  const session = openWispSession({ send: (bytes) => sent.push(bytes) }, (host, port, events) => {
    const tcp = {
      writes: [] as Uint8Array[],
      ended: false,
      destroyed: false,
      write(bytes: Uint8Array) {
        this.writes.push(bytes.slice());
      },
      end() {
        this.ended = true;
      },
      destroy() {
        this.destroyed = true;
      },
    };
    opened.push({ host, port, events, tcp });
    return tcp;
  });
  return { sent, opened, session };
}

describe('wisp session', () => {
  it('answers the handshake with stream credit', () => {
    const { sent } = harness();
    expect(sent).toHaveLength(1);
    const frame = read(sent[0]!);
    expect(frame.type).toBe(3);
    expect(frame.id).toBe(0);
    expect(new DataView(frame.payload.buffer, frame.payload.byteOffset, frame.payload.byteLength).getUint32(0, true)).toBeGreaterThan(0);
  });

  it('opens a tcp stream and forwards both directions', () => {
    const { sent, opened, session } = harness();
    session.receive(connect('dl-cdn.alpinelinux.org', 443));
    expect(opened).toHaveLength(1);
    expect(opened[0]?.host).toBe('dl-cdn.alpinelinux.org');
    expect(opened[0]?.port).toBe(443);

    const body = new TextEncoder().encode('GET /');
    session.receive(packet(2, 7, body));
    expect(new TextDecoder().decode(opened[0]?.tcp.writes[0])).toBe('GET /');
    expect(read(sent.at(-1)!).type).toBe(3);

    opened[0]?.events.onData(new TextEncoder().encode('HTTP/1.1 200'));
    const data = read(sent.at(-1)!);
    expect(data.type).toBe(2);
    expect(data.id).toBe(7);
    expect(new TextDecoder().decode(data.payload)).toBe('HTTP/1.1 200');
  });

  it('refuses a stream that is not tcp', () => {
    const { sent, opened, session } = harness();
    session.receive(connect('example.com', 80, 2));
    expect(opened).toHaveLength(0);
    const frame = read(sent.at(-1)!);
    expect(frame.type).toBe(4);
    expect(frame.payload[0]).toBe(WISP_CLOSE_INVALID);
  });

  it('ends the tcp stream when the guest closes it', () => {
    const { opened, session } = harness();
    session.receive(connect('example.com', 80));
    session.receive(packet(4, 7, Uint8Array.of(2)));
    expect(opened[0]?.tcp.ended).toBe(true);
    expect(opened[0]?.tcp.destroyed).toBe(false);
  });
});
