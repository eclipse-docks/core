import path from 'node:path';
import { createRequire } from 'node:module';
import net from 'node:net';
import { Readable } from 'node:stream';
import type { Duplex } from 'node:stream';
import type { ReadableStream as WebReadableStream } from 'node:stream/web';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin, PreviewServer, ResolvedConfig, UserConfig, ViteDevServer } from 'vite';
import { WebSocketServer, type RawData, type WebSocket } from 'ws';
import { DISTRO_FILES, publishDistroImages } from './distro-files';
import { WISP_CLOSE_CLEAN, WISP_CLOSE_NETWORK, WISP_CLOSE_REFUSED, WISP_CLOSE_TIMEOUT, WISP_CLOSE_UNREACHABLE, openWispSession } from './wisp-session';

const require = createRequire(import.meta.url);
const DISTRO_FILE_SET = new Set<string>(DISTRO_FILES);

function unkernelVersion(): string {
  const pkg = require('unkernel/package.json') as { version: string };
  return pkg.version;
}

/** Path under `/unkernel/`, or null when the request is for something else. */
export function unkernelRelativePath(url: string, base: string): string | null {
  const pathOnly = (url.split('?')[0] ?? '').replace(/\/{2,}/g, '/');
  const prefix = `${base.endsWith('/') ? base : `${base}/`}unkernel/`.replace(/\/{2,}/g, '/');
  const relative = pathOnly.startsWith(prefix)
    ? pathOnly.slice(prefix.length)
    : pathOnly.startsWith('/unkernel/')
      ? pathOnly.slice('/unkernel/'.length)
      : '';
  if (!relative || relative.includes('..')) return null;
  return decodeURIComponent(relative);
}

async function proxyDistro(req: IncomingMessage, res: ServerResponse, file: string): Promise<void> {
  const upstream = `https://github.com/pithings/unkernel/releases/download/v${unkernelVersion()}/${file}`;
  const headers: Record<string, string> = {};
  if (req.headers.range) headers.Range = String(req.headers.range);
  const response = await fetch(upstream, { headers, redirect: 'follow' });
  res.statusCode = response.status;
  for (const name of ['content-type', 'content-length', 'content-range', 'accept-ranges']) {
    const value = response.headers.get(name);
    if (value) res.setHeader(name, value);
  }
  if (!response.body) {
    res.end();
    return;
  }
  Readable.fromWeb(response.body as WebReadableStream).pipe(res);
}

function serveDistro(req: IncomingMessage, res: ServerResponse, next: () => void, base: string): void {
  const relative = unkernelRelativePath(req.url ?? '', base);
  if (relative == null) {
    next();
    return;
  }
  if (!DISTRO_FILE_SET.has(relative)) {
    res.statusCode = 404;
    res.end();
    return;
  }
  void proxyDistro(req, res, relative).catch(() => {
    if (res.headersSent) return;
    res.statusCode = 502;
    res.end();
  });
}

function reasonFor(error: NodeJS.ErrnoException): number {
  if (error.code === 'ECONNREFUSED') return WISP_CLOSE_REFUSED;
  if (error.code === 'ETIMEDOUT') return WISP_CLOSE_TIMEOUT;
  if (error.code === 'ENOTFOUND' || error.code === 'EAI_AGAIN') return WISP_CLOSE_UNREACHABLE;
  return WISP_CLOSE_NETWORK;
}

function acceptWisp(ws: WebSocket): void {
  const session = openWispSession({ send: (bytes) => ws.send(bytes) }, (host, port, events) => {
    const pending: Uint8Array[] = [];
    let ready = false;
    let ended = false;
    let reported = false;
    const socket = net.connect({ host, port });
    const report = (reason: number) => {
      if (reported) return;
      reported = true;
      events.onClose(reason);
    };
    socket.on('connect', () => {
      ready = true;
      for (const chunk of pending) socket.write(chunk);
      pending.length = 0;
      if (ended) socket.end();
    });
    socket.on('data', (chunk: Buffer) => events.onData(chunk));
    socket.on('error', (error: NodeJS.ErrnoException) => report(reasonFor(error)));
    socket.on('close', () => report(WISP_CLOSE_CLEAN));
    return {
      write(bytes) {
        const copy = bytes.slice();
        if (ready) socket.write(copy);
        else pending.push(copy);
      },
      end() {
        ended = true;
        if (ready) socket.end();
      },
      destroy() {
        socket.destroy();
      },
    };
  });
  ws.on('message', (data) => session.receive(frame(data)));
  ws.on('close', () => session.shutdown());
  ws.on('error', () => session.shutdown());
}

function frame(data: RawData): Uint8Array {
  if (Buffer.isBuffer(data)) return data;
  if (Array.isArray(data)) return Buffer.concat(data);
  return new Uint8Array(data);
}

function isWisp(url: string, base: string): boolean {
  const relative = unkernelRelativePath(url, base);
  return relative === 'wisp' || relative === 'wisp/';
}

type AssetServer = {
  config: { base: string };
  middlewares: ViteDevServer['middlewares'];
  httpServer: {
    on(event: 'upgrade', listener: (req: IncomingMessage, socket: Duplex, head: Buffer) => void): void;
  } | null;
};

/** Proxies the published distro images, and carries guest TCP over a same-origin Wisp socket. */
export function unkernelDistroPlugin(): Plugin {
  let base = '/';
  let buildConfig: ResolvedConfig | undefined;
  const mount = (server: AssetServer) => {
    const resolved = server.config.base || base;
    server.middlewares.use((req, res, next) => serveDistro(req, res, next, resolved));
    if (!server.httpServer) return;
    const sockets = new WebSocketServer({ noServer: true });
    server.httpServer.on('upgrade', (req, socket, head) => {
      if (!isWisp(req.url ?? '', resolved)) return;
      sockets.handleUpgrade(req, socket, head, (ws) => acceptWisp(ws));
    });
  };
  return {
    name: 'docks-unkernel-distro',
    config(config): UserConfig {
      const pageBase = typeof config.base === 'string' && config.base.length > 0 ? config.base : '/';
      return { define: { __ECLIPSE_DOCKS_UNKERNEL_BASE__: JSON.stringify(pageBase) } };
    },
    configResolved(config) {
      base = config.base;
      buildConfig = config;
    },
    async closeBundle() {
      if (!buildConfig || buildConfig.command !== 'build' || buildConfig.build.write === false) return;
      const outDir = path.resolve(buildConfig.root, buildConfig.build.outDir);
      buildConfig.logger.info('Copying unkernel boot images into the build');
      await publishDistroImages(outDir, buildConfig.cacheDir, unkernelVersion());
    },
    configureServer(server) {
      mount(server);
    },
    configurePreviewServer(server) {
      mount(server as PreviewServer);
    },
  };
}

/** Discovered by `@eclipse-docks/core`'s `resolveDepVersionsPlugin`. */
export function autoVitePlugin(): Plugin {
  return unkernelDistroPlugin();
}
