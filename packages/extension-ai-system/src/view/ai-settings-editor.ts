import '@eclipse-docks/core/externals/webawesome';
import {
  DocksPart,
  EditorInput,
  confirmDialog,
  toastError,
  subscribe,
  toastInfo,
  unsubscribe,
} from '@eclipse-docks/core';
import { css, customElement, html, property, state } from '@eclipse-docks/core/externals/lit';
import {
  aiRuntime,
  TOPIC,
  clearBuiltinMemory,
  defaultProvidersSettings,
  fetchOpenAICompatibleModels,
  listMemoryContributions,
  parseModelIds,
  uniqueProviderId,
  type MemorySearchHit,
} from '../runtime';
import type { ProviderConfig, ProviderPreset, ProvidersSettings, RemoteModelInfo, ToolApprovalMode } from '../runtime';

const APPROVAL_OPTIONS: Array<{ value: ToolApprovalMode; label: string; hint: string }> = [
  {
    value: 'auto_safe',
    label: 'Auto-approve non-critical',
    hint: 'The agent classifies each tool as safe or critical; only critical ones ask for approval',
  },
  { value: 'manual', label: 'Manual', hint: 'Confirm every tool before it runs' },
  { value: 'auto_all', label: 'Approve all', hint: 'Run every tool without asking' },
];

@customElement('docks-ai-settings-editor')
export class DocksAiSettingsEditor extends DocksPart {
  @property({ attribute: false }) public input?: EditorInput;

  @state() private settings: ProvidersSettings = defaultProvidersSettings();
  @state() private presets: ProviderPreset[] = aiRuntime.listProviderPresets();
  @state() private approvalMode: ToolApprovalMode = 'auto_safe';
  @state() private memoryEnabled = false;
  @state() private availableModels: Record<number, RemoteModelInfo[]> = {};
  @state() private loadingModels: Record<number, boolean> = {};
  @state() private modelErrors: Record<number, string> = {};
  @state() private memoryStores: Array<{ name: string; description: string; writable: boolean }> = [];
  @state() private builtinEntries: MemorySearchHit[] = [];
  @state() private memoryDraft = '';
  @state() private editingMemoryId: string | null = null;
  @state() private editingMemoryText = '';

  private unsubs: string[] = [];
  private fetchControllers = new Map<number, AbortController>();
  private fetchTimers = new Map<number, ReturnType<typeof setTimeout>>();
  private autoFetchedKeys = new Set<string>();

  protected doInitUI(): void {
    aiRuntime.start();
    this.loadFromRuntime();
    this.unsubs.push(
      subscribe(TOPIC.providersChanged, () => {
        this.presets = aiRuntime.listProviderPresets();
        if (!this.isDirty()) this.loadFromRuntime();
      }),
      subscribe(TOPIC.approvalModeChanged, (mode) => {
        this.approvalMode = mode as ToolApprovalMode;
      }),
      subscribe(TOPIC.memoryEnabledChanged, (enabled) => {
        this.memoryEnabled = Boolean(enabled);
      }),
    );
  }

  disconnectedCallback(): void {
    for (const token of this.unsubs) unsubscribe(token);
    this.unsubs = [];
    for (const timer of this.fetchTimers.values()) clearTimeout(timer);
    this.fetchTimers.clear();
    for (const controller of this.fetchControllers.values()) controller.abort();
    this.fetchControllers.clear();
    super.disconnectedCallback();
  }

  private loadFromRuntime(): void {
    this.presets = aiRuntime.listProviderPresets();
    void this.refreshMemory();
    const loaded = aiRuntime.getProvidersSettings();
    const providers = loaded.providers.map((provider) =>
      this.localPreset(provider) && (provider.baseUrl || provider.apiKey)
        ? { ...provider, baseUrl: '', apiKey: '' }
        : provider,
    );
    const stripped = providers.some((provider, index) => provider !== loaded.providers[index]);
    this.settings = stripped ? { ...loaded, providers } : loaded;
    this.approvalMode = aiRuntime.getApprovalMode();
    this.memoryEnabled = aiRuntime.getMemoryEnabled();
    this.availableModels = {};
    this.loadingModels = {};
    this.modelErrors = {};
    this.autoFetchedKeys.clear();
    this.markDirty(stripped);
    this.settings.providers.forEach((provider, index) => {
      if (this.localPreset(provider)) return;
      if (provider.apiKey.trim() && provider.baseUrl.trim()) {
        void this.fetchModels(index, { auto: true });
      }
    });
  }

  private async refreshMemory(): Promise<void> {
    const contributions = listMemoryContributions();
    this.memoryStores = contributions.map((entry) => ({
      name: entry.name,
      description: entry.description,
      writable: typeof entry.add === 'function',
    }));
    const builtin = contributions.find((entry) => entry.name === 'builtin');
    this.builtinEntries = builtin?.list ? await builtin.list() : [];
  }

  private builtinStore() {
    return listMemoryContributions().find((entry) => entry.name === 'builtin');
  }

  private async addBuiltinEntry(): Promise<void> {
    const text = this.memoryDraft.trim();
    if (!text) return;
    await this.builtinStore()?.add?.(text);
    this.memoryDraft = '';
    await this.refreshMemory();
    toastInfo('Instruction added');
  }

  private startEditBuiltinEntry(id: string, content: string): void {
    this.editingMemoryId = id;
    this.editingMemoryText = content;
  }

  private cancelEditBuiltinEntry(): void {
    this.editingMemoryId = null;
    this.editingMemoryText = '';
  }

  private async saveBuiltinEntry(): Promise<void> {
    const id = this.editingMemoryId;
    const text = this.editingMemoryText.trim();
    if (!id || !text) return;
    const store = this.builtinStore();
    if (store?.update) await store.update(id, text);
    else {
      await store?.remove?.(id);
      await store?.add?.(text);
    }
    this.cancelEditBuiltinEntry();
    await this.refreshMemory();
    toastInfo('Instruction updated');
  }

  private async removeBuiltinEntry(id: string): Promise<void> {
    if (this.editingMemoryId === id) this.cancelEditBuiltinEntry();
    await this.builtinStore()?.remove?.(id);
    await this.refreshMemory();
  }

  private async clearBuiltin(): Promise<void> {
    const ok = await confirmDialog(
      'Clear all instructions? This removes every built-in memory entry. Contribution stores are unchanged.',
    );
    if (!ok) return;
    this.cancelEditBuiltinEntry();
    await clearBuiltinMemory();
    await this.refreshMemory();
    toastInfo('Instructions cleared');
  }

  private setApprovalMode(mode: ToolApprovalMode): void {
    this.approvalMode = mode;
    aiRuntime.setApprovalMode(mode);
  }

  private setMemoryEnabled(enabled: boolean): void {
    this.memoryEnabled = enabled;
    aiRuntime.setMemoryEnabled(enabled);
  }

  private touch(next: ProvidersSettings): void {
    this.settings = next;
    this.markDirty(true);
  }

  private updateProvider(index: number, patch: Partial<ProviderConfig>): void {
    const prev = this.settings.providers[index];
    const providers = this.settings.providers.map((p, i) => (i === index ? { ...p, ...patch } : p));
    let defaultProviderId = this.settings.defaultProviderId;
    if (patch.id && prev?.id === defaultProviderId) {
      defaultProviderId = patch.id;
    }
    this.touch({ ...this.settings, defaultProviderId, providers });

    if (patch.apiKey !== undefined || patch.baseUrl !== undefined) {
      const next = providers[index];
      if (next?.apiKey.trim() && next.baseUrl.trim()) {
        this.scheduleFetchModels(index);
      } else if (!next?.apiKey.trim()) {
        this.clearModels(index);
      }
    }
  }

  private clearModels(index: number): void {
    this.fetchTimers.get(index) && clearTimeout(this.fetchTimers.get(index)!);
    this.fetchTimers.delete(index);
    this.fetchControllers.get(index)?.abort();
    this.fetchControllers.delete(index);
    const { [index]: _a, ...available } = this.availableModels;
    const { [index]: _b, ...loading } = this.loadingModels;
    const { [index]: _c, ...errors } = this.modelErrors;
    this.availableModels = available;
    this.loadingModels = loading;
    this.modelErrors = errors;
  }

  private scheduleFetchModels(index: number): void {
    const existing = this.fetchTimers.get(index);
    if (existing) clearTimeout(existing);
    this.fetchTimers.set(
      index,
      setTimeout(() => {
        this.fetchTimers.delete(index);
        void this.fetchModels(index, { auto: true });
      }, 400),
    );
  }

  private async fetchModels(index: number, opts: { auto?: boolean } = {}): Promise<void> {
    const provider = this.settings.providers[index];
    if (!provider) return;
    if (this.localPreset(provider)) {
      if (opts.auto) return;
      await this.reloadListedModels(index, provider.id);
      return;
    }
    if (!provider.baseUrl.trim()) {
      toastError('Set a base URL before fetching models');
      return;
    }
    if (opts.auto && !provider.apiKey.trim()) return;

    const fingerprint = `${provider.baseUrl}|${provider.apiKey}`;
    if (opts.auto && this.autoFetchedKeys.has(fingerprint) && this.availableModels[index]?.length) {
      return;
    }

    this.fetchControllers.get(index)?.abort();
    const controller = new AbortController();
    this.fetchControllers.set(index, controller);
    this.loadingModels = { ...this.loadingModels, [index]: true };
    this.modelErrors = { ...this.modelErrors, [index]: '' };

    try {
      const models = await fetchOpenAICompatibleModels(
        provider.baseUrl,
        provider.apiKey || undefined,
        controller.signal,
      );
      if (controller.signal.aborted) return;
      this.availableModels = { ...this.availableModels, [index]: models };
      this.autoFetchedKeys.add(fingerprint);
      if (!opts.auto) toastInfo(`Loaded ${models.length} models`);
    } catch (err) {
      if (controller.signal.aborted) return;
      const message = err instanceof Error ? err.message : String(err);
      this.modelErrors = { ...this.modelErrors, [index]: message };
      this.availableModels = { ...this.availableModels, [index]: [] };
      if (!opts.auto) toastError(message);
    } finally {
      if (this.fetchControllers.get(index) === controller) {
        this.fetchControllers.delete(index);
        this.loadingModels = { ...this.loadingModels, [index]: false };
      }
    }
  }

  private async reloadListedModels(index: number, providerId: string): Promise<void> {
    this.loadingModels = { ...this.loadingModels, [index]: true };
    this.modelErrors = { ...this.modelErrors, [index]: '' };
    try {
      const models = await aiRuntime.listProviderModels(providerId);
      this.availableModels = { ...this.availableModels, [index]: models };
      this.presets = aiRuntime.listProviderPresets();
      toastInfo(models.length ? `Loaded ${models.length} models` : 'No models reported');
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.modelErrors = { ...this.modelErrors, [index]: message };
      toastError(message);
    } finally {
      this.loadingModels = { ...this.loadingModels, [index]: false };
    }
  }

  private onModelsSelect(index: number, e: Event): void {
    const target = e.target as HTMLSelectElement & { value: string | string[] };
    const value = target.value;
    const selected = Array.isArray(value) ? value : value ? [value] : [];
    this.updateProvider(index, { models: selected.join(',') });
  }

  private addProvider(): void {
    this.touch({
      ...this.settings,
      providers: [
        ...this.settings.providers,
        { id: '', baseUrl: '', apiKey: '', models: '', enabled: true },
      ],
    });
  }

  private presetFor(id: string): ProviderPreset | undefined {
    return this.presets.find((preset) => preset.id === id);
  }

  /** All presets stay available so a second OpenAI-compatible row can reuse the OpenAI template. */
  private presetOptions(_currentId: string): ProviderPreset[] {
    return this.presets;
  }

  /** Keep the typed id as-is; only the preset dropdown allocates `id-n` when cloning. */
  private onProviderIdInput(index: number, value: string): void {
    const current = this.settings.providers[index];
    if (!current || current.id === value) return;
    const trimmed = value.trim();
    const preset = this.presetFor(trimmed);
    // Typing a known preset id on an empty row still fills URL/models; never rewrite the typed id.
    if (preset && !current.baseUrl.trim() && !parseModelIds(current.models).length) {
      this.updateProvider(index, {
        id: value,
        baseUrl: preset.baseUrl,
        apiKey: preset.requiresApiKey ? current.apiKey : '',
        models: preset.models,
      });
      return;
    }
    this.updateProvider(index, { id: value });
  }

  /**
   * Dropdown pick applies preset defaults. If that preset id is already used, allocate `id-2`
   * (then `-3`, …). A later rename in the ID field keeps whatever the user types.
   */
  private selectPreset(index: number, id: string): void {
    const current = this.settings.providers[index];
    if (!id || !current) return;
    if (current.id === id) {
      if (this.localPreset(current) && (current.baseUrl || current.apiKey)) {
        this.updateProvider(index, { baseUrl: '', apiKey: '' });
      }
      return;
    }
    const preset = this.presetFor(id);
    if (!preset) {
      this.updateProvider(index, { id });
      return;
    }
    const nextId = uniqueProviderId(
      preset.id,
      this.settings.providers.map((provider) => provider.id),
      { exclude: current.id },
    );
    this.updateProvider(index, {
      id: nextId,
      baseUrl: preset.baseUrl,
      apiKey: preset.requiresApiKey ? current.apiKey : '',
      models: preset.models,
    });
  }

  private async deleteProvider(index: number): Promise<void> {
    const provider = this.settings.providers[index];
    if (!provider) return;
    if (!(await confirmDialog(`Delete provider "${provider.id || '(unnamed)'}"?`))) return;
    this.clearModels(index);
    const providers = this.settings.providers.filter((_, i) => i !== index);
    const defaultProviderId =
      this.settings.defaultProviderId === provider.id
        ? (providers.find((p) => p.enabled)?.id ?? '')
        : this.settings.defaultProviderId;
    this.touch({ providers, defaultProviderId });
    this.reindexModelState(index);
  }

  /** Shift per-row model fetch state after a row is removed. */
  private reindexModelState(removed: number): void {
    const remap = <T,>(src: Record<number, T>): Record<number, T> => {
      const next: Record<number, T> = {};
      for (const [key, value] of Object.entries(src)) {
        const i = Number(key);
        if (Number.isNaN(i) || i === removed) continue;
        next[i > removed ? i - 1 : i] = value;
      }
      return next;
    };
    this.availableModels = remap(this.availableModels);
    this.loadingModels = remap(this.loadingModels);
    this.modelErrors = remap(this.modelErrors);
  }

  private setDefault(id: string): void {
    this.touch({ ...this.settings, defaultProviderId: id });
  }

  override async save(): Promise<void> {
    if (!this.isDirty()) return;
    try {
      await aiRuntime.setProvidersSettings(this.settings);
      this.loadFromRuntime();
      toastInfo('AI providers saved');
    } catch (err) {
      toastError(err instanceof Error ? err.message : String(err));
    }
  }

  protected renderContent() {
    const rows = this.settings.providers;
    return html`
      <div class="editor">
        <section class="section">
          <header class="header">
            <div>
              <h2>AI Providers</h2>
              <p class="hint">
                Pick a known provider or type any id. Re-picking a preset already in use starts as
                <code>openai-2</code> (etc.); rename the id afterward to keep your own key.
              </p>
            </div>
            <wa-button size="s" variant="brand" appearance="filled" @click=${() => this.addProvider()}>
              <wa-icon slot="start" name="plus"></wa-icon>
              Add provider
            </wa-button>
          </header>

          ${rows.length === 0
            ? html`<wa-callout variant="neutral" appearance="outlined">No providers configured.</wa-callout>`
            : html`
                <div class="table-wrap">
                  <table class="providers">
                    <thead>
                      <tr>
                        <th class="col-on">On</th>
                        <th class="col-id">ID</th>
                        <th class="col-url">Base URL</th>
                        <th class="col-key">API Key</th>
                        <th class="col-models">Models</th>
                        <th class="col-default">Default</th>
                        <th class="col-actions"></th>
                      </tr>
                    </thead>
                    <tbody>
                      ${rows.map((provider, index) => this.renderRow(provider, index))}
                    </tbody>
                  </table>
                </div>
              `}

          <wa-callout variant="neutral" appearance="plain" size="s">
            <wa-icon slot="icon" name="circle-info"></wa-icon>
            Pick a known provider or type any id and its base URL. Re-picking a preset that is already used allocates
            <code>id-2</code> initially; you can rename that id and the preferred key is kept. Duplicate ids are only
            split on save. Enter an API key when that endpoint requires one. Catalog ids become
            <code>providerId/modelId</code> for Auto routing.
          </wa-callout>
        </section>

        <section class="section">
          <header class="header">
            <div>
              <h2>Tool approvals</h2>
            </div>
          </header>
          <wa-radio-group
            name="approval-mode"
            label="Approval mode"
            orientation="vertical"
            .value=${this.approvalMode}
            @change=${(e: Event) => {
              const value = (e.target as HTMLInputElement).value;
              if (value === 'manual' || value === 'auto_safe' || value === 'auto_all') {
                this.setApprovalMode(value);
              }
            }}
          >
            ${APPROVAL_OPTIONS.map(
              (option) => html`
                <wa-radio value=${option.value}>
                  <span class="approval-option">
                    <span class="approval-label">${option.label}</span>
                    <span class="approval-hint">${option.hint}</span>
                  </span>
                </wa-radio>
              `,
            )}
          </wa-radio-group>
        </section>

        <section class="section">
          <header class="header">
            <div>
              <h2>Memory</h2>
              <p class="hint">
                Standing instructions for the coding agent across chats (style, prefs, project rules). Off by
                default — enable so matching notes are injected and the agent can save new ones.
              </p>
            </div>
            <wa-button size="s" appearance="plain" @click=${() => void this.refreshMemory()}>
              <wa-icon slot="start" name="arrows-rotate"></wa-icon>
              Refresh
            </wa-button>
          </header>
          <wa-switch
            size="s"
            ?checked=${this.memoryEnabled}
            @change=${(e: Event) =>
              this.setMemoryEnabled((e.target as HTMLInputElement).checked)}
          >
            Enable memory
            <span slot="hint"
              >When on, instructions below are available to the agent, and it can add more when you ask it to
              remember something.</span
            >
          </wa-switch>

          <div class="memory-entries">
            <header class="header">
              <h3>Instructions</h3>
              ${this.builtinEntries.length
                ? html`
                    <wa-button size="s" appearance="plain" variant="danger" @click=${() => void this.clearBuiltin()}>
                      Clear all
                    </wa-button>
                  `
                : ''}
            </header>

            <div class="memory-compose">
              <wa-textarea
                size="s"
                rows="3"
                resize="vertical"
                placeholder="e.g. Prefer tabs over spaces. Never invent API keys."
                .value=${this.memoryDraft}
                @input=${(e: Event) => {
                  this.memoryDraft = (e.target as HTMLTextAreaElement).value;
                }}
              ></wa-textarea>
              <wa-button
                size="s"
                variant="brand"
                appearance="filled"
                ?disabled=${!this.memoryDraft.trim()}
                @click=${() => void this.addBuiltinEntry()}
              >
                <wa-icon slot="start" name="plus"></wa-icon>
                Add
              </wa-button>
            </div>

            ${this.builtinEntries.length
              ? this.builtinEntries.map((entry) => {
                  const id = String(entry.metadata?.id ?? '');
                  const editing = id && this.editingMemoryId === id;
                  return html`
                    <div class="memory-entry ${editing ? 'is-editing' : ''}">
                      ${editing
                        ? html`
                            <wa-textarea
                              size="s"
                              rows="3"
                              resize="vertical"
                              .value=${this.editingMemoryText}
                              @input=${(e: Event) => {
                                this.editingMemoryText = (e.target as HTMLTextAreaElement).value;
                              }}
                            ></wa-textarea>
                            <div class="memory-entry-actions">
                              <wa-button
                                size="s"
                                variant="brand"
                                appearance="filled"
                                ?disabled=${!this.editingMemoryText.trim()}
                                @click=${() => void this.saveBuiltinEntry()}
                              >
                                Save
                              </wa-button>
                              <wa-button
                                size="s"
                                appearance="plain"
                                @click=${() => this.cancelEditBuiltinEntry()}
                              >
                                Cancel
                              </wa-button>
                            </div>
                          `
                        : html`
                            <p>${entry.content}</p>
                            ${id
                              ? html`
                                  <div class="memory-entry-actions">
                                    <wa-button
                                      size="s"
                                      appearance="plain"
                                      title="Edit"
                                      @click=${() => this.startEditBuiltinEntry(id, entry.content)}
                                    >
                                      <wa-icon name="pencil" label="Edit"></wa-icon>
                                    </wa-button>
                                    <wa-button
                                      size="s"
                                      appearance="plain"
                                      variant="danger"
                                      title="Delete"
                                      @click=${() => void this.removeBuiltinEntry(id)}
                                    >
                                      <wa-icon name="trash" label="Delete"></wa-icon>
                                    </wa-button>
                                  </div>
                                `
                              : ''}
                          `}
                    </div>
                  `;
                })
              : html`
                  <wa-callout variant="neutral" appearance="outlined" size="s">
                    No instructions yet. Add standing rules the agent should follow across chats.
                  </wa-callout>
                `}
          </div>

          ${this.memoryStores.length > 1
            ? html`
                <div class="memory-stores">
                  <h3>Other stores</h3>
                  <ul>
                    ${this.memoryStores
                      .filter((store) => store.name !== 'builtin')
                      .map(
                        (store) => html`
                          <li>
                            <strong>${store.name}</strong>
                            <span class="approval-hint">${store.writable ? 'writable' : 'read-only'}</span>
                            <p class="hint">${store.description}</p>
                          </li>
                        `,
                      )}
                  </ul>
                </div>
              `
            : ''}
        </section>
      </div>
    `;
  }

  private renderRow(provider: ProviderConfig, index: number) {
    const isDefault = this.settings.defaultProviderId === provider.id;
    return html`
      <tr class=${isDefault ? 'is-default' : ''}>
        <td>
          <wa-checkbox
            ?checked=${provider.enabled}
            @change=${(e: Event) =>
              this.updateProvider(index, { enabled: (e.target as HTMLInputElement).checked })}
          ></wa-checkbox>
        </td>
        <td class="col-id">
          <wa-dropdown
            class="provider-id"
            size="s"
            placement="bottom-start"
            distance="4"
            @wa-select=${(e: CustomEvent<{ item?: { value?: string } }>) => {
              const value = e.detail?.item?.value;
              if (value) this.selectPreset(index, value);
            }}
          >
            <wa-input
              slot="trigger"
              size="s"
              placeholder="provider id"
              .value=${provider.id}
              @input=${(e: Event) =>
                this.onProviderIdInput(index, (e.target as HTMLInputElement).value)}
            ></wa-input>
            ${this.presetOptions(provider.id).map(
              (preset) => html`
                <wa-dropdown-item
                  value=${preset.id}
                  type="checkbox"
                  .checked=${provider.id === preset.id}
                >
                  ${preset.label}
                  ${preset.label === preset.id
                    ? ''
                    : html`<span slot="details">${preset.id}</span>`}
                </wa-dropdown-item>
              `,
            )}
          </wa-dropdown>
        </td>
        <td>
          <wa-input
            size="s"
            .value=${this.localPreset(provider) ? '' : provider.baseUrl}
            placeholder=${this.localPreset(provider)
              ? 'In the browser'
              : this.presetFor(provider.id)?.baseUrl || 'https://api.openai.com/v1'}
            ?disabled=${Boolean(this.localPreset(provider))}
            @input=${(e: Event) =>
              this.updateProvider(index, { baseUrl: (e.target as HTMLInputElement).value })}
          ></wa-input>
        </td>
        <td>
          <wa-input
            size="s"
            type="password"
            password-toggle
            .value=${this.localPreset(provider) ? '' : provider.apiKey}
            placeholder=${this.localPreset(provider)
              ? 'Not used'
              : this.providerRequiresApiKey(provider)
                ? 'required'
                : 'optional'}
            ?disabled=${Boolean(this.localPreset(provider))}
            @input=${(e: Event) =>
              this.updateProvider(index, { apiKey: (e.target as HTMLInputElement).value })}
          ></wa-input>
        </td>
        <td>${this.renderModelsCell(provider, index)}</td>
        <td class="col-default">
          ${isDefault
            ? html`<wa-tag size="s" variant="brand" pill>Default</wa-tag>`
            : html`
                <wa-button
                  size="s"
                  appearance="plain"
                  ?disabled=${!provider.id}
                  @click=${() => this.setDefault(provider.id)}
                >
                  Set
                </wa-button>
              `}
        </td>
        <td class="col-actions">
          <wa-button
            size="s"
            appearance="plain"
            variant="danger"
            title="Delete"
            @click=${() => void this.deleteProvider(index)}
          >
            <wa-icon name="trash" label="Delete"></wa-icon>
          </wa-button>
        </td>
      </tr>
    `;
  }

  /** In-browser providers list models themselves, even if the row still has a leftover URL. */
  private localPreset(provider: ProviderConfig): ProviderPreset | undefined {
    const preset = this.presetFor(provider.id);
    if (!preset?.catalog.length || preset.baseUrl.trim()) return undefined;
    return preset;
  }

  /** Cloned OpenAI rows (`openai-2`) and api.openai.com URLs still need a key. */
  private providerRequiresApiKey(provider: ProviderConfig): boolean {
    const preset = this.presetFor(provider.id);
    if (preset) return preset.requiresApiKey;
    if (/api\.openai\.com/i.test(provider.baseUrl)) return true;
    const base = provider.baseUrl.trim();
    if (!base) return false;
    return this.presets.some((entry) => entry.baseUrl.trim() === base && entry.requiresApiKey);
  }

  private renderModelOptions(choices: Array<{ id: string; name?: string; group?: string }>) {
    const buckets = new Map<string, Array<{ id: string; name?: string; group?: string }>>();
    const unlabeled: Array<{ id: string; name?: string; group?: string }> = [];
    for (const choice of choices) {
      const group = choice.group?.trim();
      if (!group) {
        unlabeled.push(choice);
        continue;
      }
      const list = buckets.get(group) ?? [];
      list.push(choice);
      buckets.set(group, list);
    }
    if (!buckets.size) {
      return unlabeled.map((choice) => html`<wa-option value=${choice.id}>${choice.name || choice.id}</wa-option>`);
    }
    const order = ['GPU', 'CPU', 'NPU'];
    const labels = [...buckets.keys()].sort((a, b) => {
      const left = order.indexOf(a);
      const right = order.indexOf(b);
      return (left === -1 ? order.length : left) - (right === -1 ? order.length : right) || a.localeCompare(b);
    });
    const option = (choice: { id: string; name?: string }) =>
      html`<wa-option value=${choice.id}>${choice.name || choice.id}</wa-option>`;
    return [
      ...labels.flatMap((label) => [
        html`<wa-divider label-placement="start">${label}</wa-divider>`,
        ...(buckets.get(label) ?? []).map(option),
      ]),
      ...unlabeled.map(option),
    ];
  }

  private modelChoices(provider: ProviderConfig, index: number) {
    const local = this.localPreset(provider);
    if (local?.catalog.length) return local.catalog;
    return this.availableModels[index] ?? [];
  }

  private renderModelsCell(provider: ProviderConfig, index: number) {
    const hasKey = Boolean(provider.apiKey.trim());
    const choices = this.modelChoices(provider, index);
    const loading = Boolean(this.loadingModels[index]);
    const error = this.modelErrors[index];
    const selected = parseModelIds(provider.models);
    const local = Boolean(this.localPreset(provider));
    const showPicker = hasKey || choices.length > 0;

    if (!showPicker) {
      return html`
        <div class="models-cell">
          <wa-input
            size="s"
            .value=${provider.models}
            placeholder="gpt-4o-mini,gpt-4o"
            @input=${(e: Event) =>
              this.updateProvider(index, { models: (e.target as HTMLInputElement).value })}
          ></wa-input>
          <wa-button
            size="s"
            appearance="plain"
            title="Fetch models"
            ?disabled=${(!local && !provider.baseUrl.trim()) || loading}
            ?loading=${loading}
            @click=${() => void this.fetchModels(index)}
          >
            <wa-icon name="arrows-rotate" label="Reload models"></wa-icon>
          </wa-button>
        </div>
      `;
    }

    return html`
      <div class="models-cell">
        <wa-select
          size="s"
          multiple
          with-clear
          placeholder=${loading ? 'Loading models…' : 'Select models'}
          .value=${selected}
          ?disabled=${loading && choices.length === 0}
          @change=${(e: Event) => this.onModelsSelect(index, e)}
        >
          ${this.renderModelOptions(choices)}
          ${selected
            .filter((id) => !choices.some((m) => m.id === id))
            .map((id) => html`<wa-option value=${id}>${id}</wa-option>`)}
        </wa-select>
        <wa-button
          size="s"
          appearance="plain"
          title="Reload models"
          ?disabled=${loading}
          ?loading=${loading}
          @click=${() => void this.fetchModels(index)}
        >
          <wa-icon name="arrows-rotate" label="Reload models"></wa-icon>
        </wa-button>
      </div>
      ${error ? html`<div class="models-error">${error}</div>` : ''}
    `;
  }

  static styles = css`
    :host {
      display: block;
      height: 100%;
    }

    .editor {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-2xl);
      padding: var(--wa-space-l);
      min-width: 0;
    }

    .section {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-l);
      min-width: 0;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: var(--wa-space-m);
      flex-wrap: wrap;
    }

    .header h2 {
      margin: 0;
      font-size: var(--wa-font-size-l);
    }

    wa-radio-group {
      max-width: 36rem;
    }

    .approval-option {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-3xs);
      padding-block: var(--wa-space-3xs);
    }

    .approval-label {
      font-weight: 500;
    }

    .approval-hint {
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-s);
    }

    .memory-stores {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-s);
    }

    .memory-stores h3 {
      margin: 0;
      font-size: var(--wa-font-size-m);
    }

    .memory-stores ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-m);
    }

    .memory-stores li {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-3xs);
    }

    .memory-entries {
      display: flex;
      flex-direction: column;
      gap: var(--wa-space-s);
    }

    .memory-entries h3 {
      margin: 0;
      font-size: var(--wa-font-size-m);
    }

    .memory-compose {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: var(--wa-space-s);
    }

    .memory-compose wa-textarea {
      width: 100%;
    }

    .memory-compose wa-button {
      align-self: flex-start;
    }

    .memory-entry {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: var(--wa-space-s);
      padding: var(--wa-space-s);
      border: 1px solid var(--wa-color-surface-border);
      border-radius: var(--wa-border-radius-m);
    }

    .memory-entry:not(.is-editing) {
      flex-direction: row;
      align-items: flex-start;
      justify-content: space-between;
    }

    .memory-entry p {
      margin: 0;
      flex: 1;
      white-space: pre-wrap;
    }

    .memory-entry wa-textarea {
      width: 100%;
    }

    .memory-entry-actions {
      display: flex;
      flex-shrink: 0;
      gap: var(--wa-space-2xs);
    }

    .hint {
      margin: var(--wa-space-2xs) 0 0;
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-s);
    }

    .table-wrap {
      overflow: auto;
      border: var(--wa-border-width-s) solid var(--wa-color-border-normal);
      border-radius: var(--wa-border-radius-m);
    }

    table.providers {
      width: 100%;
      border-collapse: collapse;
      min-width: 64rem;
    }

    th,
    td {
      padding: var(--wa-space-2xs) var(--wa-space-s);
      border-bottom: var(--wa-border-width-s) solid var(--wa-color-border-normal);
      text-align: left;
      vertical-align: middle;
    }

    th {
      font-size: var(--wa-font-size-xs);
      font-weight: 600;
      color: var(--wa-color-text-quiet);
      background: var(--wa-color-surface-lowered);
      white-space: nowrap;
    }

    tr.is-default td {
      background: color-mix(in srgb, var(--wa-color-brand-fill-normal) 8%, transparent);
    }

    tbody tr:last-child td {
      border-bottom: none;
    }

    .col-on {
      width: 2.5rem;
    }

    .col-id,
    td.col-id {
      width: 14rem;
      min-width: 14rem;
    }

    td.col-id wa-dropdown.provider-id {
      display: block;
      width: 100%;
    }

    td.col-id wa-dropdown.provider-id wa-input {
      width: 100%;
      min-width: 12rem;
    }

    td.col-id wa-dropdown.provider-id::part(menu) {
      min-width: 14rem;
    }

    .col-key {
      width: 11rem;
    }

    .col-models {
      min-width: 26rem;
    }

    .col-default {
      width: 5.5rem;
      white-space: nowrap;
    }

    .col-actions {
      width: 2.75rem;
      text-align: end;
    }

    td wa-input,
    td wa-select {
      width: 100%;
    }

    .models-cell {
      display: flex;
      gap: var(--wa-space-2xs);
      align-items: flex-start;
      min-width: 14rem;
    }

    .models-cell wa-input,
    .models-cell wa-select {
      flex: 1;
      min-width: 18rem;
      --tag-max-size: 28ch;
    }

    .models-error {
      margin-top: var(--wa-space-3xs);
      color: var(--wa-color-danger-on-quiet);
      font-size: var(--wa-font-size-xs);
    }

    code {
      font-family: var(--wa-font-family-code, var(--wa-font-mono));
      font-size: 0.9em;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'docks-ai-settings-editor': DocksAiSettingsEditor;
  }
}
