import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import path from 'path';
import dts from 'vite-plugin-dts';

/** Emit the kernel as its own file. A `?url` import otherwise becomes a base64 data URL. */
function emitKernelWasm(): Plugin {
  return {
    name: 'emit-unkernel-wasm',
    enforce: 'pre',
    load(id) {
      const [file, query] = id.split('?');
      if (!file?.endsWith('unkernel.wasm')) return null;
      if (query && !query.split('&').includes('url')) return null;
      const referenceId = this.emitFile({
        type: 'asset',
        name: 'unkernel.wasm',
        source: readFileSync(file),
      });
      return `export default import.meta.ROLLUP_FILE_URL_${referenceId};`;
    },
  };
}

const __dirname = dirname(fileURLToPath(import.meta.url));

const isExternal = (id: string): boolean => {
  if (id.includes('?') || id.endsWith('.wasm')) return false;
  if (id.startsWith('./') || id.startsWith('../')) return false;
  if (path.isAbsolute(id) && id.includes('/src/')) return false;
  return true;
};

export default defineConfig({
  plugins: [
    emitKernelWasm(),
    dts({
      outDir: 'dist',
      entryRoot: 'src',
      rollupTypes: false,
      tsconfigPath: path.resolve(__dirname, 'tsconfig.build.json'),
    }),
  ],
  build: {
    lib: {
      entry: {
        index: path.resolve(__dirname, 'src/index.ts'),
        api: path.resolve(__dirname, 'src/api.ts'),
        vite: path.resolve(__dirname, 'src/vite.ts'),
      },
      formats: ['es'],
      fileName: (_, name) => `${name}.js`,
    },
    rolldownOptions: {
      external: isExternal,
      output: { format: 'es' },
    },
    outDir: 'dist',
    sourcemap: true,
    minify: false,
    assetsInlineLimit: 0,
  },
  experimental: {
    renderBuiltUrl(filename, { hostType }) {
      if (hostType !== 'js') return { relative: true };
      return { runtime: `new URL(${JSON.stringify(filename)}, import.meta.url).href` };
    },
  },
});
