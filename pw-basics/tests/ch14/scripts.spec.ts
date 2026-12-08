import { test, expect } from '@playwright/test';

test('addInitScript runs before the page’s own code', async ({ page }) => {
  // #region init
  await page.addInitScript(() => {
    document.cookie = 'consent=accepted; path=/';             // as if the user had already accepted
  });
  await page.goto('/playground/storage');
  await expect(page.getByTestId('cookie-banner')).toBeHidden();
  // #endregion
});

test('waitForFunction: wait for any condition in the page', async ({ page }) => {
  // #region waitfn
  await page.goto('/playground/infinite-scroll');
  await page.waitForFunction(() => document.querySelectorAll('[data-testid=feed-item]').length >= 6);
  console.log('First batch is in');
  // #endregion
});
