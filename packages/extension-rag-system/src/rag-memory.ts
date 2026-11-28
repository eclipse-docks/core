import {
  SYSTEM_MEMORY,
  type MemoryContribution,
} from '@eclipse-docks/extension-ai-system/api';
import { contributionRegistry, createLogger } from '@eclipse-docks/core';
import { searchWorkspaceDocuments } from './rag-service';
import { SEARCH_CONFIG } from './utils/constants';

const logger = createLogger('RAGMemory');

/** Read-only SYSTEM_MEMORY contribution backed by the document index. */
export const ragMemoryContribution: MemoryContribution = {
  name: 'workspace-documents',
  label: 'Workspace documents',
  description:
    'Indexed workspace documents. Prefer this for factual recall from project files; use rag.checindexed before file-scoped RAG search.',
  async search(query: string) {
    try {
      const results = await searchWorkspaceDocuments(query, {
        limit: SEARCH_CONFIG.DEFAULT_LIMIT,
      });
      return results.map((result) => ({
        content: [
          `File: ${result.document.filePath}`,
          ...result.matchedSnippets,
        ].join('\n'),
        score: result.relevance,
        metadata: {
          path: result.document.filePath,
          fileName: result.document.fileName,
          id: result.document.filePath,
        },
      }));
    } catch (error) {
      logger.warn(`RAG memory search failed: ${error}`);
      return [];
    }
  },
};

export function registerRagMemoryContribution(): () => void {
  contributionRegistry.registerContribution(SYSTEM_MEMORY, ragMemoryContribution);
  return () =>
    contributionRegistry.unregisterContribution(SYSTEM_MEMORY, ragMemoryContribution.name);
}
