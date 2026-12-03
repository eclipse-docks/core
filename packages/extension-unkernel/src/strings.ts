import { i18n } from '@eclipse-docks/core';

export const t = await i18n(import.meta.glob('./i18n*.json'), true);
