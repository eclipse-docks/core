# `@eclipse-docks/extension-ai-system`

AI chat runtime for Eclipse Docks. Consumers use `@eclipse-docks/extension-ai-system/api`.

The agent loop runs on `@strands-agents/sdk` behind `aiRuntime`. Callers never import Strands. Chat snapshots live under the `ai-sessions` IndexedDB root; provider settings stay in `persistenceService` under `ai/v1/providers`. Legacy `ai/v1/state` is left in place for downgrade.

## Façade highlights

- Sessions, routing, attachments, and `TOPIC` events stay on `aiRuntime`
- `addSystemPromptEnhancer` injects via Strands `ContextInjector`
- `SYSTEM_SKILLS` contributions become `AgentSkills`
- `SYSTEM_MEMORY` / `MemoryContribution` feed `MemoryManager` when memory is enabled in settings (off by default). Built-in memory is writable under `ai-sessions/memory/`
- `checkpoint`, `listSnapshots`, `restoreSnapshot`, and `deleteSession` operate on host-owned snapshots

## Breaking changes

- Chat history is no longer the source of truth in `ai/v1/state` for new turns; snapshots under `ai-sessions` are. Downgrade still finds old chats in `ai/v1/state`.
- Compaction, tool-result spill, the tool broker, and the specialist loop are removed. Context overflow uses Strands `contextManager` + archive (`retrieve_context`).
- Removed exports: `formatSkillForPrompt`, `formatSkillsPromptSection`, `selectRelevantSkills`, `compactSession`, `ToolBroker`.
- Prefer `SYSTEM_MEMORY` over `addSystemPromptEnhancer` for RAG-style recall. `ragPromptEnhancer` is a no-op stub.
- Model stream tool schemas are typed as `ProviderToolDefinition`. The docks catalog keeps `ToolDefinition` (`name`, `description`, `inputSchema`, `readOnly`, `run`).

## Attachments

Composer supports attachments (paperclip / drag-drop / Ctrl+V, up to 8). Payloads live on the session and under `ai-sessions/<sessionId>/attachments/`. Live refs project under `in-memory/<sessionId>/`. Supported: text (≤~100k chars) and visual media (jpeg/png/gif/webp/svg/ico/bmp/avif/tiff, ≤4MB).
