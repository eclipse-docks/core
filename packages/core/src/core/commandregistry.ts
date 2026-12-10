import logger from "./logger";
import { publish } from "./events";
import { CommandContribution, contributionRegistry } from "./contributionregistry";
import { rootContext } from "./di";
import { activePartSignal, activeEditorSignal } from "./appstate";

export const TOPIC_COMMAND_REGISTERED = "events/commandregistry/commandRegistered";

export interface Parameter {
    name: string;
    description: string;
    type?: string;
    required: boolean;
    allowedValues?: string[];
}

export interface Variable {
    name: string;
    description: string;
    type?: string;
}

export interface LLMOptions {
    prompt?: string;
    model?: string;
}

export type CommandGrant = "r" | "w";

/** Marks a command as a filesystem shell verb. Models see `shell` instead of these commands. */
export const COMMAND_TAG_SHELL = "shell";

export function commandHasTag(command: { tags?: string[] } | undefined, tag: string): boolean {
    return command?.tags?.includes(tag) === true;
}

export class Command {
    id: string;
    name: string;
    description: string;
    icon?: string;
    keyBinding?: string;
    parameters?: Parameter[];
    output?: Variable[];
    llm?: LLMOptions;
    tags?: string[];
    grants?: CommandGrant[];

    constructor(id: string, name: string, description: string, parameters?: Parameter[], output?: Variable[]) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.parameters = parameters || [];
        this.output = output || [];
    }
}

/** A name, or one answer chosen from a list. */
export interface CommandPrompt {
    kind: "text" | "choice";
    message: string;
    defaultValue?: string;
    /** Selectable answers. A confirmation is this list with Yes and No. */
    choices?: string[];
    /** When false, the answer has to be one of choices. Defaults to true. */
    custom?: boolean;
}

export interface ExecutionContext {
    [key: string]: any;

    params?: ExecuteParams;
    activePart?: any;
    activeEditor?: any;
    /** Workspace-relative directory for a shell session. Absent outside a session. */
    cwd?: string;
    /** Directory the shell session was opened with. `cd` with no path returns here. */
    initialCwd?: string;
    /** When set, shell verbs read prompts from the terminal instead of a dialog. */
    readLine?: (prompt: string) => Promise<string | undefined>;
    /** When set, shell verbs ask in the host UI. A chat uses this for questions and choices. */
    ask?: (prompt: CommandPrompt) => Promise<string | undefined>;
}

export interface ExecuteParams {
    [key: string]: any;
}

export interface Handler {
    canExecute?: (context: ExecutionContext) => boolean;
    execute: (context: ExecutionContext) => any | Promise<any>;
    ranking?: number;  // Higher ranking = higher priority (default: 0)
}

export interface Commands {
    [commandId: string]: Command
}

function formatCommandResultForLog(value: unknown): string {
    if (value === undefined) {
        return "undefined";
    }
    if (value === null) {
        return "null";
    }
    if (typeof value === "string") {
        return value.length > 300 ? `${value.slice(0, 300)}…` : value;
    }
    if (typeof value === "number" || typeof value === "boolean") {
        return String(value);
    }
    try {
        const s = JSON.stringify(value);
        return s.length > 300 ? `${s.slice(0, 300)}…` : s;
    } catch {
        return String(value);
    }
}

function sanitizeCommandValueForLog(value: unknown, depth = 0): unknown {
    if (depth > 4) return "…";
    if (value === null || value === undefined) return value;
    if (typeof value === "string") {
        return value.length > 120 ? `${value.slice(0, 120)}… (${value.length} chars)` : value;
    }
    if (typeof value !== "object") return value;
    if (Array.isArray(value)) {
        return value.slice(0, 10).map((entry) => sanitizeCommandValueForLog(entry, depth + 1));
    }
    const sanitized: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value)) {
        sanitized[key] = sanitizeCommandValueForLog(entry, depth + 1);
    }
    return sanitized;
}

function formatCommandParamsForLog(params: ExecuteParams | undefined): string {
    if (!params) return "";
    try {
        const s = JSON.stringify(sanitizeCommandValueForLog(params));
        return s.length > 500 ? `${s.slice(0, 500)}…` : s;
    } catch {
        return "[unserializable params]";
    }
}

export class CommandStack {
    //private stack: any[] = []

    public async execute(commandId: any, context: ExecutionContext) {
        return commandRegistry.execute(commandId, context);
    }

    public async undo() {
        // TODO undo last command on stack
    }

    public async redo() {
        // TODO redo last command on stack
    }
}

export class CommandRegistry {
    private commands: Commands = {};
    private handlers: Map<string, Handler[]> = new Map();

    registerHandler(commandId: string, handler: Handler) {
        if (!this.handlers.has(commandId)) {
            this.handlers.set(commandId, []);
        }
        const handlerList = this.handlers.get(commandId) as Handler[];
        handlerList.push(handler);
        // Sort by ranking (higher ranking first), default ranking is 0
        handlerList.sort((a, b) => (b.ranking ?? 0) - (a.ranking ?? 0));
    }

    getHandler(commandId: string): Handler[] | undefined {
        return this.handlers.get(commandId)
    }

    /**
     * Creates an ExecutionContext with the current application state
     * 
     * @param params Optional command parameters
     * @returns ExecutionContext with captured application state
     */
    createExecutionContext(params?: ExecuteParams): ExecutionContext {
        const context: ExecutionContext = {
            params: params || {},
            activePart: activePartSignal.get(),
            activeEditor: activeEditorSignal.get()
        };

        return context;
    }

    async execute(commandId: string, context: ExecutionContext = {}) {
        const handlers = this.getHandler(commandId);

        if (!handlers) {
            logger.debug(`[CommandRegistry] No handlers registered for command: ${commandId}`);
            throw new Error(`No handlers registered for command: ${commandId}`);
        }

        const command = this.getCommand(commandId);
        const paramsStr = context.params ? ` params: ${formatCommandParamsForLog(context.params)}` : '';
        logger.debug(`[CommandRegistry] Executing command: ${commandId}${command ? ` (${command.name})` : ''}${paramsStr}`);

        // Handlers are already sorted by ranking, so iterate in order
        for (const handler of handlers) {
            if (handler.canExecute === undefined || handler.canExecute(context)) {
                try {
                    const raw = handler.execute(context);
                    const result = await Promise.resolve(raw);
                    logger.debug(
                        `[CommandRegistry] Command executed successfully: ${commandId} (result: ${formatCommandResultForLog(result)})`,
                    );
                    return result;
                } catch (error) {
                    const errorMsg = error instanceof Error ? error.message : String(error);
                    logger.error(`[CommandRegistry] Command execution failed: ${commandId} - ${errorMsg}`);
                    throw error;
                }
            }
        }
        logger.error(`[CommandRegistry] No handler found to execute command: ${commandId}`);
    }

    createAndRegisterCommand(id: string, name: string, description: string, parameters: Parameter[], handler?: Handler) {
        const command = new Command(id, name, description, parameters);
        this.registerCommand(command)
        if (handler) {
            this.registerHandler(id, handler)
        }
    }

    registerCommand(command: Command): void {
        this.commands[command.id] = command;
        publish(TOPIC_COMMAND_REGISTERED, command);
    }

    hasCommand(commandId: string): boolean {
        return commandId in this.commands
    }

    listCommands(context?: ExecutionContext): Commands {
        if (context) {
            // filter by commands which have at least one executable handler
            return Object.values(this.commands).filter(command => {
                const handlers = commandRegistry.getHandler(command.id) || []
                return handlers.some(handler => handler.canExecute === undefined || handler.canExecute(context))
            }).reduce((acc: any, command) => {
                acc[command.id] = command
                return acc
            }, {})
        }
        return this.commands
    }

    getCommand(commandId: string): Command {
        return <Command>this.commands[commandId]
    }

    registerAll(options: RegisterOptions) {
        const commandId = options.command.id
        this.registerCommand(options.command)
        if (options.handler) {
            this.registerHandler(commandId, options.handler)
        }
        if (options.contribution && options.contribution.target) {
            contributionRegistry.registerContribution(options.contribution.target, {
                command: commandId,
                ...options.contribution
            } as CommandContribution)
        }
    }
}

export const commandRegistry = new CommandRegistry();
rootContext.put("commandRegistry", commandRegistry);

export interface RegisterOptions {
    command: Command,
    handler?: Handler,
    contribution?: Omit<CommandContribution, 'command'>,
}

export const registerAll = (options: RegisterOptions) => {
    commandRegistry.registerAll(options);
}

function positionalSignature(parameters: Parameter[] | undefined): string {
    if (!parameters?.length) return "";
    const parts = parameters.map((parameter) => {
        const typed = parameter.type === "number" || parameter.type === "boolean"
            ? `${parameter.name}:${parameter.type}`
            : parameter.name;
        return parameter.required ? typed : `[${typed}]`;
    });
    return ` ${parts.join(" ")}`;
}

function shellTaggedVerbs(): Command[] {
    return Object.values(commandRegistry.listCommands())
        .filter((command) => commandHasTag(command, COMMAND_TAG_SHELL))
        .sort((a, b) => a.id.localeCompare(b.id));
}

/** Short shell help for tool descriptions: usage rules and verb names only. */
export function describeShellCommands(): string {
    const names = shellTaggedVerbs().map((command) => command.id);
    return [
        "Run a shell line. && sequences commands, | passes the previous result as parameters, and & starts a command without waiting.",
        "Positional arguments fill parameters in the order shown. name=value sets a parameter by name.",
        "Double or single quotes protect spaces and && | & inside a value.",
        "Multi-line or awkward text uses a heredoc parameter: name=<<'EOF' then body lines then EOF on its own line (example: touch path=a.js contents=<<'EOF').",
        "A bare <<'EOF' fills the next positional parameter (example: touch a.js <<'EOF' sets contents).",
        "Prefer a structured tool when one exists (for example canvas.apply_source for an open canvas).",
        "Run --commands for each verb's parameters, grants, and description.",
        names.length ? `Commands: ${names.join(", ")}.` : "Commands: (none registered).",
    ].join("\n");
}

function formatCommandSchemas(commands: Command[], emptyMessage: string): string {
    const catalog = commands.map((command) => {
        const grants = command.grants?.length ? command.grants.join(", ") : "w";
        const head = `${command.id} (${grants})${positionalSignature(command.parameters)}`;
        return `${head}\n  ${command.description}`;
    });
    return catalog.length ? catalog.join("\n") : emptyMessage;
}

/** Full shell verb schemas (for `shell --commands` / REPL `help`). Description is indented for wrap readability. */
export function describeShellCommandSchemas(): string {
    return formatCommandSchemas(shellTaggedVerbs(), "No shell commands registered.");
}

/** Every registered command schema. Interactive shell `help --all` only — not for AI agents. */
export function describeAllCommandSchemas(): string {
    const commands = Object.values(commandRegistry.listCommands()).sort((a, b) => a.id.localeCompare(b.id));
    return formatCommandSchemas(commands, "No commands registered.");
}