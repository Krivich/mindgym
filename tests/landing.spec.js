import { test, expect } from '@playwright/test';

test('Лендинг содержит ключевую педагогическую фразу', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.core-idea')).toHaveText('Потому что знания — не навыки.');
  await expect(page.locator('.benefits')).toContainText('Микродиалог погружает в задачу и помогает формулировать ответ — мозг учится применять знания');
});
