import { test, expect } from '@playwright/test';

// #region handler
test('a cookie banner that may or may not appear', async ({ page }) => {
  await page.addLocatorHandler(page.getByTestId('cookie-banner'), async (banner) => {
    await banner.getByRole('button', { name: 'Reject' }).click(); // close it
  });

  await page.goto('/playground/storage');
  await page.getByRole('button', { name: 'Save to local storage' }).click();
  await expect(page.getByTestId('storage-view')).toContainText('consent=rejected');
});
// #endregion
