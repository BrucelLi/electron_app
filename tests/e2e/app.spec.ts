import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.electronAPI = {
      openFile: async () => null,
      onFileSelected: () => () => undefined,
    };
  });
});

test('renders the app shell and Tailwind typography utility', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: /hello electron/i })).toBeVisible();
  await expect(page.getByText(/appName:/)).toBeVisible();

  const typographySample = page.getByText('44213121231');

  await expect(typographySample).toBeVisible();
  await expect(typographySample).toHaveCSS('font-size', '20px');
  await expect(typographySample).toHaveCSS('font-weight', '700');
  await expect(typographySample).toHaveCSS('line-height', '28px');
});
