import { extensionRegistry, i18n } from '@eclipse-docks/core';
import pkg from '../package.json';

const t = await i18n(import.meta.glob('./i18n*.json'), true);

extensionRegistry.registerExtension({
  id: pkg.name,
  name: t.EXT_UNKERNEL_NAME,
  description: t.EXT_UNKERNEL_DESC,
  loader: () => import('./unkernel-extension'),
  icon: 'server',
  dependencies: ['@eclipse-docks/extension-terminal'],
});
