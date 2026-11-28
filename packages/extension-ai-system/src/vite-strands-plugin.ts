import type { Plugin } from 'vite';

/**
 * The Strands SDK constructs a Bedrock model whenever an agent or decision model is created without
 * one, which statically drags the AWS SDK into browser bundles. Docks always passes its own model,
 * so these modules resolve to stubs that throw if anything ever reaches them. A missing named export
 * fails the build, which flags SDK upgrades that start importing more from these packages.
 *
 * Apps do not register this plugin. `package.json` sets `eclipseDocks.autoVitePlugin`, and
 * `resolveDepVersionsPlugin` loads {@link autoVitePlugin} when this extension is a dependency.
 */
const STUBBED_EXPORTS: Record<string, { classes: string[]; enums: string[] }> = {
  '@aws-sdk/client-bedrock-runtime': {
    classes: ['BedrockRuntimeClient', 'ConverseCommand', 'ConverseStreamCommand', 'CountTokensCommand'],
    enums: ['AudioFormat', 'DocumentFormat', 'ImageFormat', 'VideoFormat'],
  },
  '@smithy/fetch-http-handler': { classes: ['FetchHttpHandler'], enums: [] },
};

const STUB_PREFIX = '\0docks-strands-stub:';

function stubSource(moduleId: string): string {
  const { classes, enums } = STUBBED_EXPORTS[moduleId];
  const error = JSON.stringify(`${moduleId} is not bundled in Eclipse Docks; pass a model to the Strands agent.`);
  return [
    ...classes.map((name) => `export class ${name} { constructor() { throw new Error(${error}); } }`),
    ...enums.map((name) => `export const ${name} = {};`),
  ].join('\n');
}

export function strandsBrowserPlugin(): Plugin {
  return {
    name: 'docks-strands-browser',
    enforce: 'pre',
    resolveId(source) {
      return source in STUBBED_EXPORTS ? STUB_PREFIX + source : undefined;
    },
    load(id) {
      return id.startsWith(STUB_PREFIX) ? stubSource(id.slice(STUB_PREFIX.length)) : undefined;
    },
  };
}

/** Discovered by `@eclipse-docks/core`'s `resolveDepVersionsPlugin`. */
export const autoVitePlugin = strandsBrowserPlugin;
