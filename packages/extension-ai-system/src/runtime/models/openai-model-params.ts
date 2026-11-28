import type { EffortLevel } from '../types';

export type OpenAiApiMode = 'chat' | 'responses';

/**
 * Shape provider options for {@link OpenAIModel}.
 *
 * - `responses`: effort becomes `reasoning.effort` (tools may keep a real effort).
 * - `chat`: effort stays `reasoning_effort`; with tools it is forced to `none`.
 */
export function openAiModelParams(input: {
  api: OpenAiApiMode;
  /** Desired effort from the router (before chat/tools forcing). */
  effort?: EffortLevel | string | null;
  providerOptions?: Record<string, unknown>;
  /** Agent has tools registered (always true for docks chat turns). */
  hasTools?: boolean;
}): Record<string, unknown> {
  const source = input.providerOptions ?? {};
  const {
    reasoning_effort: _legacy,
    reasoningEffort: _camel,
    reasoning: _nested,
    ...rest
  } = source;

  const effort =
    input.effort ??
    source.reasoning_effort ??
    source.reasoningEffort ??
    (source.reasoning && typeof source.reasoning === 'object'
      ? (source.reasoning as { effort?: unknown }).effort
      : undefined);

  if (input.api === 'responses') {
    if (effort == null || effort === 'none') return { ...rest };
    return { ...rest, reasoning: { effort } };
  }

  if (input.hasTools) {
    if (effort == null && !_legacy && !_camel) return { ...rest };
    return { ...rest, reasoning_effort: 'none' };
  }
  if (effort == null) return { ...rest };
  return { ...rest, reasoning_effort: effort };
}
