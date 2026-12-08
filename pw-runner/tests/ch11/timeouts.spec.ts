import { test, expect } from '@playwright/test';

// #region settimeout
test('a long journey gets more time', async ({ page }) => {
  test.setTimeout(60_000);                      // this test only: 60 seconds
  await page.goto('/playground/dynamic');
  await page.getByRole('button', { name: 'Track order' }).click();
  await expect(page.getByTestId('order-status')).toHaveText('Delivered', { timeout: 8_000 });
});
// #endregion
