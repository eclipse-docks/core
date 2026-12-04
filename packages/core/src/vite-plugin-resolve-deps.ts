import { readFileSync, existsSync } from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import type { Plugin } from 'vite';
import type { ResolvedDependencyInfo, ResolvedDependencyMap } from './core/resolved-package-info';

export type { ResolvedDependencyInfo, ResolvedDependencyMap };

export interface ResolvedPackageInfo {
  name: string;
  version: string;
  description?: string;
  dependencies: ResolvedDependencyMap;
  /** Direct app `package.json` dependencies, in declaration order. */
  directDependencies: string[];
  /** Third-party runtime packages nested under a direct @eclipse-docks/core or extension-* dependency. */
  nestedDependencies: Record<string, string[]>;
  marketplaceCatalogUrls?: string[];
}

type LicenseField =
  | string
  | { type?: string; url?: string }
  | Array<string | { type?: string; url?: string }>;

interface PackageJson {
  name?: string;
  version?: string;
  description?: string;
  license?: LicenseField;
  homepage?: string;
  repository?: string | { type?: string; url?: string };
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  exports?: Record<string, string | { import?: string; default?: string }>;
  /** Extension-owned Vite wiring discovered by {@link resolveDepVersionsPlugin}. */
  eclipseDocks?: {
    /**
     * When true, load `exports["./vite"]` and call its `autoVitePlugin` factory.
     * When a string, treat it as a path relative to the package root instead.
     */
    autoVitePlugin?: boolean | string;
  };
}

export type ResolvePackageInfoOptions = {
  includeDevDependencies?: boolean;
  /**
   * When true (default), list each direct `@eclipse-docks/core` and `extension-*`
   * dependency's own third-party `package.json` dependencies in the About tree.
   */
  includeExtensionRuntimeDependencies?: boolean;
};

const RUNTIME_SKIP_PATTERN = /^@types\//;

const RUNTIME_SKIP_PACKAGES = new Set([
  'typescript',
  'vite',
  'vitest',
  'jsdom',
  'playwright',
  'rolldown',
  'fake-indexeddb',
  '@vitest/coverage-v8',
  'vite-plugin-dts',
  'vite-plugin-cross-origin-isolation',
  'vite-plugin-mkcert',
  'vite-plugin-pwa',
]);

function packageJsonPath(appRoot: string, packageName: string): string | null {
  const segments = packageName.startsWith('@')
    ? packageName.split('/')
    : [packageName];
  const relativePath = path.join('node_modules', ...segments, 'package.json');
  let dir = path.resolve(appRoot);
  const root = path.parse(dir).root;

  while (true) {
    const pkgPath = path.join(dir, relativePath);
    if (existsSync(pkgPath)) {
      return pkgPath;
    }
    if (dir === root) break;
    dir = path.dirname(dir);
  }
  return null;
}

function readWorkspacePackageJson(appRoot: string, depName: string): PackageJson | null {
  if (!depName.startsWith('@eclipse-docks/')) return null;

  const folder = depName === '@eclipse-docks/core' ? 'core' : depName.slice('@eclipse-docks/'.length);
  let dir = path.resolve(appRoot);
  const root = path.parse(dir).root;

  while (dir !== root) {
    const workspacePkgPath = path.join(dir, 'packages', folder, 'package.json');
    if (existsSync(workspacePkgPath)) {
      try {
        return JSON.parse(readFileSync(workspacePkgPath, 'utf8')) as PackageJson;
      } catch {
        return null;
      }
    }
    dir = path.dirname(dir);
  }

  return null;
}

function readPackageJson(appRoot: string, packageName: string): PackageJson | null {
  const pkgPath = packageJsonPath(appRoot, packageName);
  let pkg: PackageJson | null = null;
  if (pkgPath) {
    try {
      pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as PackageJson;
    } catch {
      pkg = null;
    }
  }

  const workspacePkg = readWorkspacePackageJson(appRoot, packageName);
  if (workspacePkg) {
    pkg = {
      ...workspacePkg,
      ...pkg,
      description: pkg?.description ?? workspacePkg.description,
      license: pkg?.license ?? workspacePkg.license,
      homepage: pkg?.homepage ?? workspacePkg.homepage,
      repository: pkg?.repository ?? workspacePkg.repository,
    };
  }

  return pkg;
}

function normalizeLicense(license: LicenseField | undefined): string | undefined {
  if (!license) return undefined;
  if (typeof license === 'string') return license;
  if (Array.isArray(license)) {
    const parts = license
      .map((entry) => (typeof entry === 'string' ? entry : entry.type ?? ''))
      .filter(Boolean);
    return parts.length > 0 ? parts.join(' AND ') : undefined;
  }
  return license.type;
}

function normalizeRepository(
  repository: PackageJson['repository'],
): string | undefined {
  if (!repository) return undefined;
  const raw = typeof repository === 'string' ? repository : repository.url;
  if (!raw) return undefined;
  return raw
    .replace(/^git\+/, '')
    .replace(/^git:\/\//, 'https://')
    .replace(/\.git$/, '');
}

function shouldSkipRuntimePackage(name: string): boolean {
  if (RUNTIME_SKIP_PATTERN.test(name)) return true;
  if (RUNTIME_SKIP_PACKAGES.has(name)) return true;
  if (name.startsWith('vite-plugin-')) return true;
  return false;
}

/** Unscoped `extension-*` or scoped `@namespace/extension-*` (any npm scope). */
const DEFAULT_EXTENSION_PATTERN = /^(?:@[^/]+\/)?extension-/;

function isEclipseDocksPlatformPackage(name: string): boolean {
  return name === '@eclipse-docks/core' || DEFAULT_EXTENSION_PATTERN.test(name);
}

export function resolveDependencyInfo(
  appRoot: string,
  depName: string,
): ResolvedDependencyInfo {
  const pkg = readPackageJson(appRoot, depName);

  return {
    license: normalizeLicense(pkg?.license),
    homepage: typeof pkg?.homepage === 'string' ? pkg.homepage : undefined,
    repository: normalizeRepository(pkg?.repository),
    description: typeof pkg?.description === 'string' ? pkg.description : undefined,
  };
}

function collectDirectDependencyEntries(
  pkg: PackageJson,
  options?: ResolvePackageInfoOptions,
): Array<[string, string]> {
  const deps = { ...pkg.dependencies };
  if (options?.includeDevDependencies && pkg.devDependencies) {
    Object.assign(deps, pkg.devDependencies);
  }
  return Object.entries(deps);
}

/** Direct third-party runtime dependencies declared in `seed`'s package.json. */
function collectDirectThirdPartyDependencies(appRoot: string, seed: string): string[] {
  const pkg = readPackageJson(appRoot, seed);
  if (!pkg?.dependencies) return [];

  return Object.keys(pkg.dependencies)
    .filter((dep) => !shouldSkipRuntimePackage(dep))
    .filter((dep) => !isEclipseDocksPlatformPackage(dep))
    .sort((a, b) => a.localeCompare(b));
}

function resolveDependenciesFromPkg(
  appRoot: string,
  pkg: PackageJson,
  options?: ResolvePackageInfoOptions,
): Pick<ResolvedPackageInfo, 'dependencies' | 'directDependencies' | 'nestedDependencies'> {
  const depEntries = collectDirectDependencyEntries(pkg, options);
  const directDependencies = depEntries.map(([name]) => name);
  const dependencies: ResolvedDependencyMap = {};

  for (const [name] of depEntries) {
    dependencies[name] = resolveDependencyInfo(appRoot, name);
  }

  const nestedDependencies: Record<string, string[]> = {};

  if (options?.includeExtensionRuntimeDependencies !== false) {
    for (const name of directDependencies) {
      if (!isEclipseDocksPlatformPackage(name)) continue;

      const thirdParty = collectDirectThirdPartyDependencies(appRoot, name);
      if (thirdParty.length === 0) continue;

      nestedDependencies[name] = thirdParty;
      for (const dep of thirdParty) {
        if (!dependencies[dep]) {
          dependencies[dep] = resolveDependencyInfo(appRoot, dep);
        }
      }
    }
  }

  return { dependencies, directDependencies, nestedDependencies };
}

export function resolvePackageInfo(
  appRoot: string,
  options?: ResolvePackageInfoOptions,
): ResolvedPackageInfo | null {
  const pkgPath = path.join(appRoot, 'package.json');
  if (!existsSync(pkgPath)) return null;

  let pkg: PackageJson;
  try {
    pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as PackageJson;
  } catch {
    return null;
  }

  const name = typeof pkg.name === 'string' ? pkg.name : '';
  const version = typeof pkg.version === 'string' ? pkg.version : '0.0.0';
  const description = typeof pkg.description === 'string' ? pkg.description : undefined;
  const { dependencies, directDependencies, nestedDependencies } = resolveDependenciesFromPkg(
    appRoot,
    pkg,
    options,
  );
  const marketplaceCatalogUrls = (pkg as { marketplace?: { catalogUrls?: string[] } }).marketplace
    ?.catalogUrls;

  return {
    name,
    version,
    description,
    dependencies,
    directDependencies,
    nestedDependencies,
    marketplaceCatalogUrls,
  };
}

export function resolveDepVersions(
  appRoot: string,
  options?: ResolvePackageInfoOptions,
): Record<string, string> {
  const pkgPath = path.join(appRoot, 'package.json');
  if (!existsSync(pkgPath)) return {};

  let pkg: PackageJson;
  try {
    pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as PackageJson;
  } catch {
    return {};
  }

  const depEntries = collectDirectDependencyEntries(pkg, options);
  const result: Record<string, string> = {};
  for (const [name, specifier] of depEntries) {
    const installed = readPackageJson(appRoot, name);
    result[name] =
      typeof installed?.version === 'string' ? installed.version : specifier;
  }
  return result;
}

const RESOLVED_PACKAGE_INFO_KEY = '__RESOLVED_PACKAGE_INFO__';

/** Virtual module id; prepended to `src/main.ts` when extension side-effects are enabled. */
export const VIRTUAL_EXTENSION_IMPORTS = 'virtual:eclipse-docks-extension-imports';

const RESOLVED_VIRTUAL_EXTENSION_IMPORTS = `\0${VIRTUAL_EXTENSION_IMPORTS}`;

/** App entry module transformed by {@link resolveDepVersionsPlugin}. */
const MAIN_TS_MODULE_RE = /[/\\]src[/\\]main\.ts$/;

const EXTENSION_IMPORT_STATEMENT = `import ${JSON.stringify(VIRTUAL_EXTENSION_IMPORTS)};\n`;

/** Prepends the virtual extension side-effect import when not already present. */
export function prependExtensionSideEffectImport(code: string): string {
  if (code.includes(VIRTUAL_EXTENSION_IMPORTS)) {
    return code;
  }
  return EXTENSION_IMPORT_STATEMENT + code;
}

const DEFAULT_PRIORITY_FIRST = ['@eclipse-docks/extension-pwa', 'extension-pwa'];

export interface ExtensionSideEffectsOptions {
  /**
   * When false, disables automatic extension side-effect imports. Omitted or true keeps them on.
   */
  enabled?: boolean;
  /** Dependency names to skip (even if they match `packageNamePattern`). */
  exclude?: string[];
  /**
   * Packages to load first, in order (only those present in dependencies are imported).
   * Default includes PWA so `beforeinstallprompt` can register early.
   */
  priorityFirst?: string[];
  /**
   * Which direct `dependencies` keys qualify as Docks-style extensions (`extension-*`, with an optional npm scope).
   * @default /^(?:@[^/]+\/)?extension-/
   */
  packageNamePattern?: RegExp;
}

export type ResolveDepVersionsPluginOptions = ResolvePackageInfoOptions & {
  /**
   * By default, registers a virtual module that side-effect-imports every matching direct
   * `dependencies` entry (see `ExtensionSideEffectsOptions`), and prepends
   * `import 'virtual:eclipse-docks-extension-imports'` to `src/main.ts` so extension
   * registration completes before `registerApp({ autoStart: true })`.
   * Pass `false` or `{ enabled: false }` to disable.
   */
  extensionSideEffects?: boolean | ExtensionSideEffectsOptions;
};

/** Normalized match options for {@link listExtensionSideEffectPackages}. */
export type ExtensionSideEffectsListOptions = {
  exclude: Set<string>;
  priorityFirst: string[];
  pattern: RegExp;
};

function normalizeExtensionSideEffects(
  opt: boolean | ExtensionSideEffectsOptions | undefined,
): ExtensionSideEffectsListOptions | null {
  if (opt === false) return null;
  if (opt === undefined || opt === true) {
    return {
      exclude: new Set(),
      priorityFirst: [...DEFAULT_PRIORITY_FIRST],
      pattern: DEFAULT_EXTENSION_PATTERN,
    };
  }
  if (opt.enabled === false) return null;
  return {
    exclude: new Set(opt.exclude ?? []),
    priorityFirst: opt.priorityFirst ?? [...DEFAULT_PRIORITY_FIRST],
    pattern: opt.packageNamePattern ?? DEFAULT_EXTENSION_PATTERN,
  };
}

export function listExtensionSideEffectPackages(
  dependencies: Record<string, string>,
  sideEffects: ExtensionSideEffectsListOptions,
): string[] {
  const names = Object.keys(dependencies).filter(
    (name) => sideEffects.pattern.test(name) && !sideEffects.exclude.has(name),
  );
  const prioritySet = new Set(sideEffects.priorityFirst);
  const first = sideEffects.priorityFirst.filter((p) => names.includes(p));
  const rest = names.filter((n) => !prioritySet.has(n)).sort((a, b) => a.localeCompare(b));
  return [...first, ...rest];
}

/**
 * Walks extension package.json `dependencies` to collect transitive extension-* packages
 * (e.g. extension-utils → extension-python-runtime → extension-terminal).
 */
export function collectTransitiveExtensionPackages(
  appRoot: string,
  seeds: string[],
  sideEffects: ExtensionSideEffectsListOptions,
): string[] {
  const found = new Set<string>();
  const queue = [...seeds];
  const visited = new Set<string>();

  while (queue.length > 0) {
    const name = queue.shift()!;
    if (visited.has(name)) continue;
    visited.add(name);

    const pkg = readPackageJson(appRoot, name);
    if (!pkg?.dependencies) continue;

    for (const dep of Object.keys(pkg.dependencies)) {
      if (!sideEffects.pattern.test(dep) || sideEffects.exclude.has(dep)) continue;
      found.add(dep);
      queue.push(dep);
    }
  }

  return [...found];
}

export function resolveExtensionSideEffectPackages(
  appRoot: string,
  dependencies: Record<string, string>,
  sideEffects: ExtensionSideEffectsListOptions,
): string[] {
  const direct = listExtensionSideEffectPackages(dependencies, sideEffects);
  const transitive = collectTransitiveExtensionPackages(appRoot, direct, sideEffects);
  const allNames = [...new Set([...direct, ...transitive])];
  return listExtensionSideEffectPackages(
    Object.fromEntries(allNames.map((name) => [name, '*'])),
    sideEffects,
  );
}

function dependencyKeysFromInfo(info: ResolvedPackageInfo | null | undefined): string[] {
  if (!info) return [];
  if (info.directDependencies.length > 0) {
    return info.directDependencies;
  }
  return Object.keys(info.dependencies);
}

function packageExportImportPath(
  pkg: PackageJson,
  subpath: string,
): string | undefined {
  const entry = pkg.exports?.[subpath];
  if (!entry) return undefined;
  if (typeof entry === 'string') return entry;
  return entry.import ?? entry.default;
}

/**
 * Absolute file URL for an extension's `autoVitePlugin` module, or null when the package
 * does not opt in or the module file is missing.
 */
export function resolveExtensionAutoViteModuleUrl(
  appRoot: string,
  packageName: string,
): string | null {
  const pkgPath = packageJsonPath(appRoot, packageName);
  if (!pkgPath) return null;
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as PackageJson;
  const marker = pkg.eclipseDocks?.autoVitePlugin;
  if (marker == null || marker === false) return null;

  const packageDir = path.dirname(pkgPath);
  const relative =
    typeof marker === 'string'
      ? marker
      : packageExportImportPath(pkg, './vite');
  if (!relative) return null;

  const absolute = path.resolve(packageDir, relative);
  if (!existsSync(absolute)) return null;
  return pathToFileURL(absolute).href;
}

function extensionPackagesForSideEffects(
  appRoot: string,
  options?: ResolveDepVersionsPluginOptions,
): string[] {
  const normalized = normalizeExtensionSideEffects(options?.extensionSideEffects);
  if (!normalized) return [];
  const info = resolvePackageInfo(appRoot, options);
  const depKeys = dependencyKeysFromInfo(info);
  return resolveExtensionSideEffectPackages(
    appRoot,
    Object.fromEntries(depKeys.map((name) => [name, '*'])),
    normalized,
  );
}

/** Extension packages considered for `eclipseDocks.autoVitePlugin` (independent of side-effect imports). */
function extensionPackagesForAutoVite(
  appRoot: string,
  options?: ResolveDepVersionsPluginOptions,
): string[] {
  const raw = options?.extensionSideEffects;
  const listOpts: ExtensionSideEffectsListOptions = {
    exclude: new Set(),
    priorityFirst: [],
    pattern: DEFAULT_EXTENSION_PATTERN,
  };
  if (raw && typeof raw === 'object') {
    listOpts.exclude = new Set(raw.exclude ?? []);
    listOpts.pattern = raw.packageNamePattern ?? DEFAULT_EXTENSION_PATTERN;
  }
  const info = resolvePackageInfo(appRoot, options);
  const depKeys = dependencyKeysFromInfo(info);
  return resolveExtensionSideEffectPackages(
    appRoot,
    Object.fromEntries(depKeys.map((name) => [name, '*'])),
    listOpts,
  );
}

/**
 * Load Vite plugins that extensions opt into via `package.json` → `eclipseDocks.autoVitePlugin`.
 * Each module must export `autoVitePlugin` as `() => Plugin | Plugin[]`.
 */
export async function loadExtensionAutoVitePlugins(
  appRoot: string,
  options?: ResolveDepVersionsPluginOptions,
): Promise<Plugin[]> {
  const plugins: Plugin[] = [];
  for (const name of extensionPackagesForAutoVite(appRoot, options)) {
    const moduleUrl = resolveExtensionAutoViteModuleUrl(appRoot, name);
    if (!moduleUrl) continue;
    const mod = (await import(moduleUrl)) as {
      autoVitePlugin?: () => Plugin | Plugin[];
    };
    if (typeof mod.autoVitePlugin !== 'function') continue;
    const result = mod.autoVitePlugin();
    if (Array.isArray(result)) plugins.push(...result);
    else if (result) plugins.push(result);
  }
  return plugins;
}

type PluginHook = (...args: never[]) => unknown;

/** Vite drops plugins returned from a `config` hook, so extension plugins are invoked from here. */
function pluginHook(plugin: Plugin, name: keyof Plugin): PluginHook | undefined {
  const value = plugin[name];
  if (typeof value === 'function') return value.bind(plugin) as PluginHook;
  if (value && typeof value === 'object' && 'handler' in value && typeof value.handler === 'function') {
    return value.handler.bind(plugin) as PluginHook;
  }
  return undefined;
}

export function resolveDepVersionsPlugin(
  options?: ResolveDepVersionsPluginOptions,
): Plugin {
  let appRoot = process.cwd();
  let extensionSideEffectsActive = false;
  let extensionImportPackages: string[] = [];
  let autoPlugins: Plugin[] = [];

  return {
    name: 'resolve-dep-versions',
    async config(config) {
      const root = config.root ? path.resolve(config.root) : process.cwd();
      const info = resolvePackageInfo(root, options);
      const value =
        info ?? {
          name: '',
          version: '0.0.0',
          description: undefined,
          dependencies: {},
          directDependencies: [],
          nestedDependencies: {},
          marketplaceCatalogUrls: undefined,
        };
      autoPlugins = await loadExtensionAutoVitePlugins(root, options);
      const define: Record<string, string> = {
        [RESOLVED_PACKAGE_INFO_KEY]: JSON.stringify(value),
      };
      for (const plugin of autoPlugins) {
        const result = await pluginHook(plugin, 'config')?.(config as never);
        const extra = result && typeof result === 'object' && 'define' in result ? result.define : undefined;
        if (!extra || typeof extra !== 'object') continue;
        for (const [key, entry] of Object.entries(extra)) {
          if (typeof entry === 'string') define[key] = entry;
        }
      }
      return { define };
    },
    configResolved(config) {
      appRoot = path.resolve(config.root ?? process.cwd());
      for (const plugin of autoPlugins) pluginHook(plugin, 'configResolved')?.(config as never);
      const normalized = normalizeExtensionSideEffects(options?.extensionSideEffects);
      extensionSideEffectsActive = normalized !== null;
      if (!normalized) {
        extensionImportPackages = [];
        return;
      }
      extensionImportPackages = extensionPackagesForSideEffects(appRoot, options);
    },
    configureServer(server) {
      const after: Array<() => void> = [];
      for (const plugin of autoPlugins) {
        const result = pluginHook(plugin, 'configureServer')?.(server as never);
        if (typeof result === 'function') after.push(result as () => void);
      }
      return () => {
        for (const run of after) run();
      };
    },
    async closeBundle() {
      for (const plugin of autoPlugins) await pluginHook(plugin, 'closeBundle')?.();
    },
    configurePreviewServer(server) {
      const after: Array<() => void> = [];
      for (const plugin of autoPlugins) {
        const result = pluginHook(plugin, 'configurePreviewServer')?.(server as never);
        if (typeof result === 'function') after.push(result as () => void);
      }
      return () => {
        for (const run of after) run();
      };
    },
    async resolveId(id, importer, options) {
      for (const plugin of autoPlugins) {
        const resolved = await pluginHook(plugin, 'resolveId')?.(id as never, importer as never, options as never);
        if (resolved) return resolved as string;
      }
      if (id === VIRTUAL_EXTENSION_IMPORTS) {
        return RESOLVED_VIRTUAL_EXTENSION_IMPORTS;
      }
      return undefined;
    },
    async load(id) {
      for (const plugin of autoPlugins) {
        const loaded = await pluginHook(plugin, 'load')?.(id as never);
        if (loaded != null) return loaded as string;
      }
      if (id !== RESOLVED_VIRTUAL_EXTENSION_IMPORTS) {
        return null;
      }
      if (extensionImportPackages.length === 0) {
        return 'export {};\n';
      }
      return extensionImportPackages.map((pkg) => `import ${JSON.stringify(pkg)};\n`).join('');
    },
    transform(code, id) {
      if (!extensionSideEffectsActive || extensionImportPackages.length === 0) {
        return null;
      }
      if (!MAIN_TS_MODULE_RE.test(id)) {
        return null;
      }
      const next = prependExtensionSideEffectImport(code);
      if (next === code) {
        return null;
      }
      return next;
    },
  };
}
