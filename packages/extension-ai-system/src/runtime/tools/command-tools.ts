import {
  COMMAND_TAG_SHELL,
  commandHasTag,
  commandRegistry,
  type Command,
} from '@eclipse-docks/core';
import { IMAGE_PRESENT_KEY } from '../attachments/attachments';
import type { SpecialistRole } from '../types';
import type { ToolDefinition, ToolRunContext } from './definition';
import { requestShellPrompt } from './shell-prompt';

/** Commands that must never be exposed as LLM tools (pickers, storage boots, settings). */
const SKIP = new Set([
  'open_ai_settings',
  'open_ai_config',
  'load_workspace',
  'disconnect_workspace',
  'disconnect_folder',
  'open_editor',
  'build_plan',
  'list_extensions',
  'enable_extension',
  'disable_extension',
]);

const SKIP_PREFIXES = ['disconnect_', 'install_', 'uninstall_'];

/** Built-in catalog tools that command registration must not collide with. */
export const BUILTIN_TOOL_NAMES = new Set(['fetch', 'create_plan']);

/** Working directory of the shell tool, one per chat session. */
const shellSessions = new Map<string, { cwd: string; project: string }>();

function shellSegmentIds(line: string): string[] {
  return line
    .split(/\s*&&\s*|\s*&\s*|\s*\|\s*/)
    .map((segment) => segment.trim().split(/\s+/)[0] ?? '')
    .filter(Boolean);
}

export function shellLineWrites(line: string): boolean {
  for (const id of shellSegmentIds(line)) {
    if (id === 'shell') return true;
    if (!commandRegistry.hasCommand(id)) continue;
    const command = commandRegistry.getCommand(id);
    if (command.grants?.includes('w')) return true;
    if (/delete|write|save|rm|mv|connect/i.test(command.id)) return true;
  }
  return false;
}

function commandLines(args: Record<string, unknown>): string[] {
  if (Array.isArray(args.commands)) {
    return args.commands.map((command) => String(command).trim()).filter(Boolean);
  }
  const script = typeof args.command === 'string' ? args.command : typeof args.line === 'string' ? args.line : '';
  return script.split(/\r?\n/).map((command) => command.trim()).filter(Boolean);
}

function resultRecords(value: unknown): unknown[] {
  if (!value || typeof value !== 'object') return [];
  const results = (value as { results?: unknown }).results;
  return Array.isArray(results) ? results : [];
}

function presentShellImage(output: unknown): unknown {
  if (!output || typeof output !== 'object') return output;
  const steps = (output as { commands?: Array<{ output?: unknown }> }).commands;
  const results = Array.isArray(steps)
    ? steps.flatMap((step) => resultRecords(step.output))
    : resultRecords(output);
  const dataUrl = results.find(
    (value) =>
      typeof value === 'string' &&
      value.startsWith('data:image/') &&
      !value.startsWith('data:image/svg'),
  );
  if (typeof dataUrl !== 'string') return output;
  return {
    ...(output as Record<string, unknown>),
    [IMAGE_PRESENT_KEY]: true,
    dataUrl,
    name: 'image',
    note: 'Image bytes will be provided to the model in the next message for vision inspection.',
  };
}

async function runShellCommand(
  line: string,
  cwd: string,
  explicitCwd: boolean,
  sessionId: string,
): Promise<unknown> {
  return commandRegistry.execute('shell', {
    params: explicitCwd ? { line, cwd } : { line },
    cwd: explicitCwd ? undefined : cwd,
    initialCwd: '',
    ask: (prompt) => requestShellPrompt({ sessionId, ...prompt }),
  });
}

function shellStart(ctx: ToolRunContext): string {
  const project = ctx.projectFolder ?? '';
  const stored = shellSessions.get(ctx.sessionId);
  if (!stored || stored.project !== project) return project;
  return stored.cwd;
}

function rememberedCwd(result: unknown, fallback: string): string {
  if (result && typeof result === 'object' && typeof (result as { cwd?: unknown }).cwd === 'string') {
    return (result as { cwd: string }).cwd;
  }
  return fallback;
}

async function executeShellTool(args: Record<string, unknown>, ctx: ToolRunContext): Promise<unknown> {
  const commands = commandLines(args);
  if ((ctx.role === 'plan' || ctx.role === 'explore') && commands.some(shellLineWrites)) {
    throw new Error('Plan and explore may only run shell verbs marked (r).');
  }

  const explicitCwd = typeof args.cwd === 'string';
  let cwd = explicitCwd ? String(args.cwd) : shellStart(ctx);
  if (!commands.length) {
    return runShellCommand('', cwd, false, ctx.sessionId);
  }

  const steps: Array<{ command: string; ok: boolean; output: unknown; error?: string }> = [];
  for (let index = 0; index < commands.length; index++) {
    const command = commands[index]!;
    try {
      const output = await runShellCommand(command, cwd, index === 0 && explicitCwd, ctx.sessionId);
      cwd = rememberedCwd(output, cwd);
      shellSessions.set(ctx.sessionId, { cwd, project: ctx.projectFolder ?? '' });
      const failed = Boolean(
        output && typeof output === 'object' && (output as { success?: boolean }).success === false,
      );
      const error = failed ? String((output as { error?: unknown }).error ?? 'Command failed') : undefined;
      steps.push({ command, ok: !failed, output, ...(error ? { error } : {}) });
      if (failed) break;
    } catch (err) {
      steps.push({
        command,
        ok: false,
        output: null,
        error: err instanceof Error ? err.message : String(err),
      });
      break;
    }
  }

  const failed = steps.some((step) => !step.ok);
  const output = presentShellImage({ cwd, commands: steps });
  if (failed) {
    const error = steps.find((step) => !step.ok)?.error ?? 'Command failed';
    throw Object.assign(new Error(error), { output });
  }
  return output;
}

function sanitizeName(id: string): string {
  return id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
}

function shouldSkipCommand(id: string): boolean {
  if (SKIP.has(id)) return true;
  return SKIP_PREFIXES.some((prefix) => id.startsWith(prefix));
}

function commandIsReadOnly(command: Command): boolean {
  if (command.id === 'shell') return false;
  if (command.grants?.includes('w')) return false;
  if (/delete|write|save|rm|mv|connect/i.test(command.id)) return false;
  return true;
}

const SHELL_TOOL_DESCRIPTION = [
  'Run shell commands in this chat\'s one shared shell.',
  'Pass every command in commands; they run in order and share its directory. Do not call shell once per command.',
  '&& sequences commands, | passes the previous result as parameters, and & starts a command without waiting.',
  'cd with no path returns to the directory the shell was opened in.',
  'Run "help" (or a line with --commands) when you need a verb\'s parameters, grants, or description — do not guess.',
  'When a command needs a name, a confirmation, or a choice, the chat asks; do not invent that answer.',
].join(' ');

function shellToolDefinition(): ToolDefinition {
  return {
    name: 'shell',
    description: SHELL_TOOL_DESCRIPTION,
    inputSchema: {
      type: 'object',
      properties: {
        commands: {
          type: 'array',
          items: { type: 'string' },
          description: 'Commands for this shell, in order. Each entry is one command, such as "ls" or "cat file".',
        },
        cwd: {
          type: 'string',
          description: 'Directory for the first command. Omit to continue the shell.',
        },
      },
      required: ['commands'],
    },
    readOnly: false,
    run: executeShellTool,
  };
}

function commandToolDefinition(command: Command): ToolDefinition | null {
  if (!command?.id || shouldSkipCommand(command.id)) return null;
  if (commandHasTag(command, COMMAND_TAG_SHELL)) return null;
  if (!command.description && command.id !== 'shell') return null;

  const toolName = sanitizeName(command.id);
  if (BUILTIN_TOOL_NAMES.has(toolName)) return null;
  if (command.id === 'shell') return shellToolDefinition();

  const properties: Record<string, unknown> = {};
  const required: string[] = [];
  for (const parameter of command.parameters ?? []) {
    properties[parameter.name] = {
      type: parameter.type ?? 'string',
      description: parameter.description,
      ...(parameter.allowedValues ? { enum: parameter.allowedValues } : {}),
    };
    if (parameter.required) required.push(parameter.name);
  }

  return {
    name: toolName,
    description: `${command.name}: ${command.description}`,
    inputSchema: { type: 'object', properties, required },
    readOnly: commandIsReadOnly(command),
    async run(args, ctx) {
      return commandRegistry.execute(command.id, {
        params: args,
        ask: (prompt) => requestShellPrompt({ sessionId: ctx.sessionId, ...prompt }),
      });
    },
  };
}

/** Snapshot of registered docks commands as catalog tools (excluding builtins). */
export function buildCommandTools(): ToolDefinition[] {
  const commands = Object.values(
    commandRegistry.listCommands(commandRegistry.createExecutionContext()),
  ) as Command[];
  const tools: ToolDefinition[] = [];
  for (const command of commands) {
    const tool = commandToolDefinition(command);
    if (tool) tools.push(tool);
  }
  return tools;
}
