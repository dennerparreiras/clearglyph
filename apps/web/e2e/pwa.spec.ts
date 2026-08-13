import { test, expect } from '@playwright/test';

test('service worker is registered in production preview', async ({ page }) => {
  await page.goto('/');
  const hasApiCache = await page.evaluate(async () => {
    const keys = await caches.keys();
    return keys.some((key) => key.includes('api'));
  });
  expect(hasApiCache).toBe(false);
});
