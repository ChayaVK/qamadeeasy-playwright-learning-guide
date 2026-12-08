import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/dynamic');
});

test('appears after 3 seconds', async ({ page }) => {
  // #region appear
  await page.getByRole('button', { name: 'Load the report' }).click();
  await expect(page.getByRole('progressbar', { name: 'Loading report' })).toBeVisible();
  await expect(page.getByTestId('report')).toHaveText('Report ready: 42 tests passed, 0 failed');
  // #endregion
});

test('enabled after a delay', async ({ page }) => {
  // #region enabled
  const next = page.getByRole('button', { name: 'Continue' });
  await expect(next).toBeDisabled();
  await next.click();                          // waits until it's enabled (about 4 seconds)
  await expect(page.getByTestId('toast')).toHaveText('Continued');
  // #endregion
});

test('text that changes', async ({ page }) => {
  // #region changes
  await page.getByRole('button', { name: 'Track order' }).click();
  await expect(page.getByTestId('order-status')).toHaveText('Delivered');   // after 4 changes
  // #endregion
});

test('element that goes away', async ({ page }) => {
  // #region gone
  await page.getByRole('button', { name: 'Close banner' }).click();
  await expect(page.getByTestId('promo-banner')).toBeHidden();   // gone after 2 seconds
  // #endregion
});

test('count that grows', async ({ page }) => {
  // #region grows
  await page.getByRole('button', { name: /Add 5 items/ }).click();
  await expect(page.getByTestId('item-list').getByRole('listitem')).toHaveCount(5);
  // #endregion
});

test('waitFor: wait without checking', async ({ page }) => {
  // #region waitfor
  await page.getByRole('button', { name: 'Load the report' }).click();
  await page.getByTestId('report').waitFor();                   // default: until visible
  await page.getByRole('progressbar').waitFor({ state: 'detached' });
  console.log(await page.getByTestId('report').textContent());
  // #endregion
});

test('the trap: reading too early', async ({ page }) => {
  // #region trap
  await page.getByRole('button', { name: 'Track order' }).click();
  const now = await page.getByTestId('order-status').textContent();   // reads ONCE, right now
  console.log('Read immediately:', now);
  // expect(now).toBe('Delivered')   ← would fail: it was read too early
  await expect(page.getByTestId('order-status')).toHaveText('Delivered');  // retries: passes
  // #endregion
});

test('waitForTimeout: the sleep to avoid', async ({ page }) => {
  // #region sleep
  await page.getByRole('button', { name: 'Load the report' }).click();
  await page.waitForTimeout(5000);   // always waits 5 seconds, even when 3 would do
  await expect(page.getByTestId('report')).toBeVisible();
  // #endregion
});
