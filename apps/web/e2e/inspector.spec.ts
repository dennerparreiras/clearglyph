import { test, expect } from '@playwright/test';

test('inspector loads with honest claims', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /see every character/i })).toBeVisible();
  await page.getByText('What ClearGlyph can and cannot detect', { exact: true }).click();
  await expect(page.getByText(/does not prove/i)).toBeVisible();
  await page.getByLabel(/plain-text inspector|text to inspect/i).fill('Hello\u200Bworld');
  await expect(page.getByText(/hidden or unusual characters found/i)).toBeVisible();
});
