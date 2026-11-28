import { describe, expect, it } from 'vitest';
import {
  catalogFromSettings,
  defaultProvidersSettings,
  listProviderPresets,
  normalizeProvidersSettings,
  parseModelIds,
  uniqueProviderId,
} from '../src/runtime/models/provider-config';
import { ProviderRegistry } from '../src/runtime/models/provider-registry';
import type { ModelProvider } from '../src/runtime/models/types';

describe('provider-config', () => {
  it('parses model ids', () => {
    expect(parseModelIds(' gpt-4o-mini, gpt-4o , ')).toEqual(['gpt-4o-mini', 'gpt-4o']);
  });

  it('builds catalog from defaults with per-model effort caps', () => {
    const catalog = catalogFromSettings(defaultProvidersSettings());
    expect(catalog.map((e) => e.id)).toEqual([
      'openai/gpt-4o-mini',
      'openai/gpt-4o',
      'ollama/llama3.2',
    ]);
    expect(catalog[0]?.effort.supported).toBe(false);
    expect(catalog[1]?.effort.supported).toBe(false);
  });

  it('offers OpenAI and Ollama by default and appends an activated plugin provider', () => {
    const webllm: ModelProvider = {
      id: 'webllm',
      label: 'WebLLM',
      listModels: () => [
        { id: 'Llama-3.2-1B-Instruct-q4f16_1-MLC', name: 'Llama 3.2 1B (WebLLM)' },
      ],
      stream: async function* () {},
    };
    expect(listProviderPresets().map((preset) => preset.id)).toEqual([
      'openai',
      'ollama',
      'cerebras',
      'groq',
      'mistral',
      'grok',
      'deepseek',
      'gemini',
      'together',
      'fireworks',
      'openrouter',
      'nebius',
      'deepinfra',
    ]);
    const withDefault: ModelProvider = {
      ...webllm,
      listModels: () => [
        { id: 'Llama-3.2-1B-Instruct-q4f16_1-MLC', name: 'Llama 3.2 1B (WebLLM)' },
        { id: 'Llama-3.2-3B-Instruct-q4f16_1-MLC', name: 'Llama 3.2 3B (WebLLM)' },
      ],
      defaultModelIds: ['Llama-3.2-1B-Instruct-q4f16_1-MLC'],
    };
    expect(listProviderPresets([withDefault]).find((preset) => preset.id === 'webllm')).toMatchObject({
      models: 'Llama-3.2-1B-Instruct-q4f16_1-MLC',
      catalog: [
        { id: 'Llama-3.2-1B-Instruct-q4f16_1-MLC', name: 'Llama 3.2 1B (WebLLM)' },
        { id: 'Llama-3.2-3B-Instruct-q4f16_1-MLC', name: 'Llama 3.2 3B (WebLLM)' },
      ],
    });
    const presets = listProviderPresets([webllm]);
    expect(presets.find((preset) => preset.id === 'groq')).toMatchObject({
      baseUrl: 'https://api.groq.com/openai/v1',
      requiresApiKey: true,
    });
    expect(presets.find((preset) => preset.id === 'deepseek')).toMatchObject({
      baseUrl: 'https://api.deepseek.com/v1',
    });
    expect(presets.find((preset) => preset.id === 'gemini')).toMatchObject({
      baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    });
    expect(presets.find((preset) => preset.id === 'openrouter')).toMatchObject({
      baseUrl: 'https://openrouter.ai/api/v1',
    });
    expect(presets.at(-1)).toEqual({
      id: 'webllm',
      label: 'WebLLM',
      baseUrl: '',
      models: 'Llama-3.2-1B-Instruct-q4f16_1-MLC',
      requiresApiKey: false,
      catalog: [{ id: 'Llama-3.2-1B-Instruct-q4f16_1-MLC', name: 'Llama 3.2 1B (WebLLM)' }],
    });
  });

  it('keeps hardware groups on a provider catalog', () => {
    const provider: ModelProvider = {
      id: 'webllm',
      label: 'WebLLM',
      listModels: () => [
        { id: 'gpu-model', name: 'GPU model', group: 'GPU' },
        { id: 'cpu-model', name: 'CPU model', group: 'CPU' },
        { id: 'npu-model', name: 'NPU model', group: 'NPU' },
      ],
      stream: async function* () {},
    };
    expect(listProviderPresets([provider]).find((preset) => preset.id === 'webllm')?.catalog).toEqual([
      { id: 'gpu-model', name: 'GPU model', group: 'GPU' },
      { id: 'cpu-model', name: 'CPU model', group: 'CPU' },
      { id: 'npu-model', name: 'NPU model', group: 'NPU' },
    ]);
  });

  it('skips disabled providers and fixes default', () => {
    const settings = normalizeProvidersSettings({
      defaultProviderId: 'missing',
      providers: [
        { id: 'a', baseUrl: 'http://a', apiKey: '', models: 'm1', enabled: false },
        { id: 'b', baseUrl: 'http://b', apiKey: '', models: 'm2', enabled: true },
      ],
    });
    expect(settings.defaultProviderId).toBe('b');
    expect(catalogFromSettings(settings)).toEqual([
      expect.objectContaining({ id: 'b/m2', providerId: 'b' }),
    ]);
  });

  it('allocates distinct ids so a second OpenAI-compatible endpoint can be registered', () => {
    expect(uniqueProviderId('openai', ['openai', 'ollama'])).toBe('openai-2');
    expect(uniqueProviderId('openai', ['openai', 'openai-2'])).toBe('openai-3');
    expect(uniqueProviderId('openai', ['openai', 'ollama'], { exclude: 'openai' })).toBe('openai');

    const settings = normalizeProvidersSettings({
      defaultProviderId: 'openai',
      providers: [
        { id: 'openai', baseUrl: 'https://api.openai.com/v1', apiKey: 'a', models: 'gpt-4o', enabled: true },
        { id: 'openai', baseUrl: 'https://api.openai.com/v1', apiKey: 'b', models: 'gpt-4o-mini', enabled: true },
        { id: 'proxy', baseUrl: 'http://127.0.0.1:8080/v1', apiKey: '', models: 'local', enabled: true },
      ],
    });
    expect(settings.providers.map((provider) => provider.id)).toEqual(['openai', 'openai-2', 'proxy']);
    expect(catalogFromSettings(settings).map((entry) => entry.id)).toEqual([
      'openai/gpt-4o',
      'openai-2/gpt-4o-mini',
      'proxy/local',
    ]);
  });

  it('prefers an in-browser provider over an HTTP client with the same id', () => {
    const http: ModelProvider = {
      id: 'webllm',
      baseUrl: 'http://127.0.0.1',
      listModels: () => [],
      stream: async function* () {},
    };
    const local: ModelProvider = {
      id: 'webllm',
      listModels: () => [{ id: 'Llama-3.2-1B-Instruct-q4f16_1-MLC', name: 'Llama 3.2 1B' }],
      stream: async function* () {},
    };
    const registry = new ProviderRegistry();
    registry.register(http);
    registry.registerExternal(local);
    expect(registry.get('webllm')).toBe(local);
    expect(registry.resolveProvider('webllm/Llama-3.2-1B-Instruct-q4f16_1-MLC')).toBe(local);
    expect(registry.list()).toEqual([local]);
  });
});
