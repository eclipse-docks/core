import type { ModelProvider, StreamChunk, StreamParams } from '../../src/runtime/models/types';

export type ScriptedProvider = ModelProvider & { requests: StreamParams[] };

/** Answers each model call with the next scripted chunk list, then with "done", and records every request. */
export function scriptedProvider(turns: StreamChunk[][]): ScriptedProvider {
  const requests: StreamParams[] = [];
  return {
    id: 'scripted',
    requests,
    listModels: () => [{ id: 'scripted-model', name: 'Scripted' }],
    async *stream(params) {
      requests.push(params);
      yield* turns[requests.length - 1] ?? [text('done')];
    },
  };
}

export const text = (value: string): StreamChunk => ({ type: 'text', text: value });

export const toolCall = (id: string, name: string, args: unknown): StreamChunk => ({
  type: 'tool_call_delta',
  toolCall: { id, name, arguments: JSON.stringify(args) },
});
