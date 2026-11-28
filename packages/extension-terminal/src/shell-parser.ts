import type { CommandRegistry, Command } from '@eclipse-docks/core';

export interface ParsedCommand {
  commandId: string;
  params: Record<string, string | boolean>;
}

export type ShellOperator = '&&' | '|' | '&' | null;

export interface ParsedSegment {
  command: ParsedCommand;
  operator: ShellOperator;
}

const NAMED_PARAM_REGEX = /^[a-zA-Z_][a-zA-Z0-9_]*=.*$/;
const HEREDOC_PLACEHOLDER = /^__HEREDOC_(\d+)__$/;

function tokenize(segment: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  const len = segment.length;

  while (i < len) {
    while (i < len && /\s/.test(segment[i]!)) i++;
    if (i >= len) break;

    const ch = segment[i]!;
    if (ch === '"') {
      let end = i + 1;
      while (end < len && segment[end] !== '"') {
        if (segment[end] === '\\') end++;
        end++;
      }
      tokens.push(segment.slice(i + 1, end).replace(/\\"/g, '"'));
      i = end + 1;
      continue;
    }

    if (ch === "'") {
      let end = i + 1;
      while (end < len && segment[end] !== "'") end++;
      tokens.push(segment.slice(i + 1, end));
      i = end + 1;
      continue;
    }

    let start = i;
    while (i < len && !/\s/.test(segment[i]!) && segment[i] !== '"' && segment[i] !== "'") i++;
    if (i > start) tokens.push(segment.slice(start, i));
  }
  return tokens;
}

/** Split on && / | / & only when those operators are outside quotes. */
function splitChain(line: string): { segment: string; operator: ShellOperator }[] {
  const result: { segment: string; operator: ShellOperator }[] = [];
  let lastIndex = 0;
  let i = 0;
  let quote: '"' | "'" | null = null;

  while (i < line.length) {
    const ch = line[i]!;
    if (quote) {
      if (quote === '"' && ch === '\\' && i + 1 < line.length) {
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      i++;
      continue;
    }

    if (ch === '&' && line[i + 1] === '&') {
      const segment = line.slice(lastIndex, i).trim();
      if (segment) result.push({ segment, operator: '&&' });
      i += 2;
      while (i < line.length && /\s/.test(line[i]!)) i++;
      lastIndex = i;
      continue;
    }

    if (ch === '&') {
      const segment = line.slice(lastIndex, i).trim();
      if (segment) result.push({ segment, operator: '&' });
      i += 1;
      while (i < line.length && /\s/.test(line[i]!)) i++;
      lastIndex = i;
      continue;
    }

    if (ch === '|') {
      const segment = line.slice(lastIndex, i).trim();
      if (segment) result.push({ segment, operator: '|' });
      i += 1;
      while (i < line.length && /\s/.test(line[i]!)) i++;
      lastIndex = i;
      continue;
    }

    i++;
  }

  const tail = line.slice(lastIndex).trim();
  if (tail) result.push({ segment: tail, operator: null });
  return result;
}

/** `&` does not produce a value the next command can read. */
export function rejectsBackgroundPipe(line: string): boolean {
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]!;
    if (quote) {
      if (quote === '"' && ch === '\\' && i + 1 < line.length) {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '&' && line[i + 1] !== '&') {
      let j = i + 1;
      while (j < line.length && /\s/.test(line[j]!)) j++;
      if (line[j] === '|') return true;
    }
  }
  return false;
}

/**
 * Positional tokens fill parameters in order until the first UI flag (`ask` / boolean).
 * Trailing modifiers stay named-only so unquoted multi-word contents cannot set `ask=true`
 * or append a junk `extension`.
 */
function positionalParameterNames(
  parameters: Array<{ name: string; type?: string }> | undefined,
): string[] {
  const names: string[] = [];
  for (const parameter of parameters ?? []) {
    if (parameter.type === 'boolean' || parameter.name === 'ask') break;
    names.push(parameter.name);
  }
  return names;
}

function resolveParams(
  tokens: string[],
  command: Command | undefined,
): Record<string, string | boolean> {
  const params: Record<string, string | boolean> = {};
  const positionals: string[] = [];
  const positionalNames = positionalParameterNames(command?.parameters);

  for (const token of tokens) {
    if (NAMED_PARAM_REGEX.test(token)) {
      const eqIdx = token.indexOf('=');
      const name = token.slice(0, eqIdx);
      const value = token.slice(eqIdx + 1);
      params[name] = value === 'true' || value === 'false' ? value === 'true' : value;
    } else {
      positionals.push(token);
    }
  }

  positionalNames.forEach((name, i) => {
    if (positionals[i] !== undefined && !(name in params)) {
      params[name] = positionals[i]!;
    }
  });

  return params;
}

interface HeredocOpener {
  /** Start index of `name=<<` or `<<` in the source. */
  start: number;
  /** End index after the delimiter token (before following newline). */
  end: number;
  paramName?: string;
  delim: string;
}

function parseHeredocOpenerAt(source: string, at: number): HeredocOpener | null {
  if (source.slice(at, at + 2) !== '<<') return null;

  let paramName: string | undefined;
  let start = at;
  if (at > 0) {
    const before = source.slice(0, at);
    const named = /(?:^|[\s;])([a-zA-Z_][a-zA-Z0-9_]*)=$/.exec(before);
    if (named) {
      paramName = named[1];
      start = at - named[1]!.length - 1;
    }
  }

  let i = at + 2;
  while (i < source.length && /\s/.test(source[i]!)) i++;
  if (i >= source.length) return null;

  let delim: string;
  const q = source[i];
  if (q === "'" || q === '"') {
    const close = source.indexOf(q, i + 1);
    if (close < 0) return null;
    delim = source.slice(i + 1, close);
    if (!/^\w+$/.test(delim)) return null;
    i = close + 1;
  } else {
    const m = /^(\w+)/.exec(source.slice(i));
    if (!m) return null;
    delim = m[1]!;
    i += delim.length;
  }

  return { start, end: i, paramName, delim };
}

function findHeredocOpeners(source: string): HeredocOpener[] {
  const openers: HeredocOpener[] = [];
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i]!;
    if (quote) {
      if (quote === '"' && ch === '\\' && i + 1 < source.length) {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '<' && source[i + 1] === '<') {
      const opener = parseHeredocOpenerAt(source, i);
      if (!opener) continue;
      openers.push(opener);
      i = opener.end - 1;
    }
  }
  return openers;
}

/**
 * If `text` still has an open heredoc (opener without a closing delimiter line),
 * return that delimiter so the REPL can keep reading.
 */
export function pendingHeredocDelimiter(text: string): string | null {
  const openers = findHeredocOpeners(text);
  if (!openers.length) return null;

  let cursor = 0;
  for (const opener of openers) {
    if (opener.start < cursor) continue;
    const afterOpener = text.slice(opener.end);
    const nl = afterOpener.indexOf('\n');
    if (nl < 0) return opener.delim;
    const closed = closeHeredocBody(text, opener.end + nl + 1, opener.delim);
    if (!closed) return opener.delim;
    cursor = closed.after;
  }
  return null;
}

/** Index in `text` just past the closing delimiter line, or -1 if not closed. */
function closeHeredocBody(
  text: string,
  bodyStart: number,
  delim: string,
): { body: string; after: number } | null {
  let offset = bodyStart;
  const bodyLines: string[] = [];
  while (offset <= text.length) {
    const nextNl = text.indexOf('\n', offset);
    const lineEnd = nextNl < 0 ? text.length : nextNl;
    const line = text.slice(offset, lineEnd);
    if (line === delim) {
      const after = nextNl < 0 ? text.length : nextNl + 1;
      return { body: bodyLines.join('\n'), after };
    }
    bodyLines.push(line);
    if (nextNl < 0) return null;
    offset = nextNl + 1;
  }
  return null;
}

function extractHeredocs(source: string): { text: string; bodies: string[] } {
  const openers = findHeredocOpeners(source);
  if (!openers.length) return { text: source, bodies: [] };

  const bodies: string[] = [];
  let out = '';
  let cursor = 0;

  for (const opener of openers) {
    if (opener.start < cursor) continue;
    out += source.slice(cursor, opener.start);

    const afterOpener = source.slice(opener.end);
    const nl = afterOpener.indexOf('\n');
    if (nl < 0) {
      out += source.slice(opener.start);
      cursor = source.length;
      break;
    }

    const bodyStart = opener.end + nl + 1;
    const closed = closeHeredocBody(source, bodyStart, opener.delim);
    if (!closed) {
      out += source.slice(opener.start);
      cursor = source.length;
      break;
    }

    const index = bodies.length;
    bodies.push(closed.body);
    const placeholder = `__HEREDOC_${index}__`;
    out += opener.paramName ? `${opener.paramName}=${placeholder}` : placeholder;
    if (out.length && closed.after < source.length && !/\s/.test(out[out.length - 1]!) && !/^\s/.test(source.slice(closed.after))) {
      out += ' ';
    }
    cursor = closed.after;
  }

  out += source.slice(cursor);
  return { text: out, bodies };
}

function expandHeredocPlaceholders(
  params: Record<string, string | boolean>,
  bodies: string[],
): void {
  for (const [key, value] of Object.entries(params)) {
    if (typeof value !== 'string') continue;
    const match = HEREDOC_PLACEHOLDER.exec(value);
    if (!match) continue;
    const body = bodies[Number(match[1])];
    if (body !== undefined) params[key] = body;
  }
}

export function parseShellLine(line: string, commandRegistry: CommandRegistry): ParsedSegment[] {
  const { text, bodies } = extractHeredocs(line);
  const segments = splitChain(text);
  return segments.map(({ segment, operator }) => {
    const tokens = tokenize(segment);
    if (tokens.length === 0) {
      return { command: { commandId: '', params: {} }, operator };
    }
    const commandId = tokens[0]!;
    const command = commandRegistry.hasCommand(commandId)
      ? commandRegistry.getCommand(commandId)
      : undefined;
    const params = resolveParams(tokens.slice(1), command);
    expandHeredocPlaceholders(params, bodies);
    return { command: { commandId, params }, operator };
  });
}
