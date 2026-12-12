import type { AcpByteStream } from './types';

/** Two crossed in-memory streams. Each side's readable is the other's writable. */
export function pairByteStreams(): { local: AcpByteStream; remote: AcpByteStream } {
  const toAgent = new TransformStream<Uint8Array, Uint8Array>();
  const toClient = new TransformStream<Uint8Array, Uint8Array>();
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    void toAgent.writable.close().catch(() => undefined);
    void toClient.writable.close().catch(() => undefined);
  };
  return {
    local: { readable: toClient.readable, writable: toAgent.writable, close },
    remote: { readable: toAgent.readable, writable: toClient.writable, close },
  };
}
