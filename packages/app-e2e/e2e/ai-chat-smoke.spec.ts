import { test, expect } from './fixtures.js';

const UI_MS = 8_000;

test.describe('AI chat smoke', () => {
  test('opens the AI view and shows the composer', async ({ page }) => {
    await page.goto('/', { timeout: UI_MS });
    await expect(page.locator('docks-standard-layout')).toBeVisible({ timeout: UI_MS });

    const aux = page.locator('docks-tabs#sidebar-auxiliary');
    await aux.locator('wa-tab[panel="aiview"]').click();

    const view = page.locator('docks-ai-view');
    await expect(view).toBeVisible({ timeout: UI_MS });
    await expect(view.locator('wa-textarea').first()).toBeVisible({ timeout: UI_MS });
  });
});
