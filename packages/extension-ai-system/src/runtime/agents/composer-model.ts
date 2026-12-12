import type { ProviderConfig } from '../models/provider-config';
import type { CodingAgentModel } from './types';

/** The composer model a guest agent can call, or nothing when that provider has no endpoint. */
export function composerModel(
  modelRef: string,
  providers: readonly ProviderConfig[],
): CodingAgentModel | undefined {
  const slash = modelRef.indexOf('/');
  if (slash <= 0) return undefined;
  const providerId = modelRef.slice(0, slash);
  const id = modelRef.slice(slash + 1).trim();
  if (!id) return undefined;
  const row = providers.find((entry) => entry.id === providerId && entry.enabled);
  if (!row) return undefined;
  const baseUrl = row.baseUrl.trim();
  if (!baseUrl) return undefined;
  const apiKey = row.apiKey.trim();
  return apiKey ? { id, baseUrl, apiKey } : { id, baseUrl };
}
