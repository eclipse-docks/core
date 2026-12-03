const CONNECT = 1;
const DATA = 2;
const CONTINUE = 3;
const CLOSE = 4;
const TCP = 1;
const CREDIT = 128;
const DATA_CHUNK = 16 * 1024;

export const WISP_CLOSE_CLEAN = 2;
export const WISP_CLOSE_NETWORK = 3;
export const WISP_CLOSE_INVALID = 0x41;
export const WISP_CLOSE_UNREACHABLE = 0x42;
export const WISP_CLOSE_TIMEOUT = 0x43;
export const WISP_CLOSE_REFUSED = 0x44;

export interface WispEndpoint {
  send(bytes: Uint8Array): void;
}

export interface WispTcp {
  write(bytes: Uint8Array): void;
  end(): void;
  destroy(): void;
}

export interface WispTcpEvents {
  onData(bytes: Uint8Array): void;
  onClose(reason: number): void;
}

export type OpenWispTcp = (host: string, port: number, events: WispTcpEvents) => WispTcp;

interface Stream {
  tcp: WispTcp | null;
}

/** One Wisp v1 socket: the guest's TCP connections, carried as binary frames. */
export function openWispSession(endpoint: WispEndpoint, openTcp: OpenWispTcp): {
  receive(bytes: Uint8Array): void;
  shutdown(): void;
} {
  const streams = new Map<number, Stream>();
  endpoint.send(packet(CONTINUE, 0, credit(CREDIT)));

  function finish(id: number, record: Stream, reason: number): void {
    if (streams.get(id) !== record) return;
    streams.delete(id);
    record.tcp?.destroy();
    endpoint.send(packet(CLOSE, id, Uint8Array.of(reason)));
  }

  function receive(bytes: Uint8Array): void {
    if (bytes.length < 5) return;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const id = view.getUint32(1, true);
    const payload = bytes.subarray(5);
    if (bytes[0] === CONNECT) {
      accept(id, payload);
      return;
    }
    const record = streams.get(id);
    if (!record?.tcp) return;
    if (bytes[0] === DATA) {
      record.tcp.write(payload);
      endpoint.send(packet(CONTINUE, id, credit(CREDIT)));
      return;
    }
    if (bytes[0] === CLOSE) {
      streams.delete(id);
      record.tcp.end();
    }
  }

  function accept(id: number, payload: Uint8Array): void {
    if (streams.has(id)) return;
    const host = payload.length >= 3 ? new TextDecoder().decode(payload.subarray(3)) : '';
    const port = payload.length >= 3 ? new DataView(payload.buffer, payload.byteOffset, payload.byteLength).getUint16(1, true) : 0;
    if (payload[0] !== TCP || !connectable(host, port)) {
      endpoint.send(packet(CLOSE, id, Uint8Array.of(WISP_CLOSE_INVALID)));
      return;
    }
    const record: Stream = { tcp: null };
    streams.set(id, record);
    try {
      record.tcp = openTcp(host, port, {
        onData: (chunk) => {
          if (streams.get(id) !== record) return;
          for (let offset = 0; offset < chunk.length; offset += DATA_CHUNK) {
            endpoint.send(packet(DATA, id, chunk.subarray(offset, offset + DATA_CHUNK)));
          }
        },
        onClose: (reason) => finish(id, record, reason),
      });
    } catch {
      streams.delete(id);
      endpoint.send(packet(CLOSE, id, Uint8Array.of(WISP_CLOSE_NETWORK)));
    }
  }

  function shutdown(): void {
    const open = [...streams.values()];
    streams.clear();
    for (const record of open) record.tcp?.destroy();
  }

  return { receive, shutdown };
}

function connectable(host: string, port: number): boolean {
  if (!host || host.length > 253 || port === 0) return false;
  return !/[\s/\\]/.test(host);
}

function credit(count: number): Uint8Array {
  const bytes = new Uint8Array(4);
  new DataView(bytes.buffer).setUint32(0, count, true);
  return bytes;
}

function packet(type: number, id: number, payload?: Uint8Array): Uint8Array {
  const bytes = new Uint8Array(5 + (payload?.length ?? 0));
  bytes[0] = type;
  new DataView(bytes.buffer).setUint32(1, id, true);
  if (payload?.length) bytes.set(payload, 5);
  return bytes;
}
