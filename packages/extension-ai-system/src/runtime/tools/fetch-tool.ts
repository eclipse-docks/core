import type { ToolDefinition } from './definition';

const DEFAULT_MAX_BYTES = 512_000;
const DEFAULT_MAX_CHARS = 120_000;
const DEFAULT_TIMEOUT_MS = 20_000;

function parseUrl(raw: string): URL {
  const trimmed = raw.trim();
  if (!trimmed) throw new Error('Missing url');
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`Invalid url: ${trimmed}`);
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(`Only http(s) URLs are allowed (got ${parsed.protocol})`);
  }
  return parsed;
}

function isTextualContentType(contentType: string): boolean {
  const type = contentType.split(';')[0]?.trim().toLowerCase() ?? '';
  if (!type) return true;
  if (type.startsWith('text/')) return true;
  return (
    type.includes('json') ||
    type.includes('xml') ||
    type.includes('javascript') ||
    type.includes('svg') ||
    type.includes('markdown') ||
    type.includes('yaml') ||
    type.includes('csv')
  );
}

function looksLikeUtf8Text(bytes: Uint8Array): boolean {
  if (!bytes.length) return true;
  const sample = bytes.subarray(0, Math.min(bytes.length, 512));
  let odd = 0;
  for (const b of sample) {
    if (b === 0) return false;
    if (b < 7 || (b > 13 && b < 32)) odd += 1;
  }
  return odd / sample.length < 0.1;
}

export const fetchTool: ToolDefinition = {
  name: 'fetch',
  description:
    'Fetch a remote http(s) URL and return text content (HTML, Markdown, JSON, etc.). Use for docs and references (e.g. Web Awesome agent skills on jsDelivr). Binary responses return metadata only.',
  inputSchema: {
    type: 'object',
    properties: {
      url: {
        type: 'string',
        description: 'Absolute http(s) URL to fetch',
      },
      max_chars: {
        type: 'number',
        description: `Max characters of body text to return (default ${DEFAULT_MAX_CHARS})`,
      },
    },
    required: ['url'],
  },
  readOnly: true,
  async run(args) {
    const parsed = parseUrl(String(args.url ?? ''));
    const maxCharsRaw = Number(args.max_chars);
    const maxChars =
      Number.isFinite(maxCharsRaw) && maxCharsRaw > 0
        ? Math.min(Math.floor(maxCharsRaw), DEFAULT_MAX_CHARS * 2)
        : DEFAULT_MAX_CHARS;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);
    try {
      const response = await fetch(parsed.href, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: { Accept: 'text/*, application/json, application/xml, */*;q=0.1' },
      });
      const contentType = response.headers.get('content-type') ?? '';
      const buffer = new Uint8Array(await response.arrayBuffer());
      const truncatedBytes = buffer.byteLength > DEFAULT_MAX_BYTES;
      const slice = truncatedBytes ? buffer.subarray(0, DEFAULT_MAX_BYTES) : buffer;

      if (!isTextualContentType(contentType) && !looksLikeUtf8Text(slice)) {
        return {
          url: response.url || parsed.href,
          status: response.status,
          contentType,
          byteLength: buffer.byteLength,
          binary: true,
          note: 'Response is not text; body omitted. Prefer documentation or raw text URLs.',
          ...(response.ok ? {} : { error: `HTTP ${response.status}` }),
        };
      }

      const decoded = new TextDecoder('utf-8', { fatal: false }).decode(slice);
      const truncatedChars = decoded.length > maxChars;
      const body = truncatedChars ? decoded.slice(0, maxChars) : decoded;

      return {
        url: response.url || parsed.href,
        status: response.status,
        contentType,
        byteLength: buffer.byteLength,
        truncated: truncatedBytes || truncatedChars,
        body,
        ...(response.ok ? {} : { error: `HTTP ${response.status}` }),
      };
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        throw new Error(`Timed out after ${DEFAULT_TIMEOUT_MS}ms`);
      }
      throw err instanceof Error ? err : new Error(String(err));
    } finally {
      clearTimeout(timer);
    }
  },
};
