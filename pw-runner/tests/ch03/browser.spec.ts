import { test, expect } from '@playwright/test';

// #region which
test('which browser am I?', async ({ page, browserName, isMobile }) => {
  await page.goto('/playground/browser-info');
  const size = await page.getByRole('row', { name: /Window size/ }).getByRole('cell').textContent();
  console.log(`${browserName.padEnd(8)} mobile=${isMobile} window=${size}`);
  await expect(page.getByTestId('browser-info')).toBeVisible();
});
// #endregion

// #region skipbrowser
test('a check only for Chromium', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Uses a Chromium-only feature');
  await page.goto('/');
  await expect(page).toHaveTitle(/QAMadeEasy/);
});
// #endregion
