import { test, expect } from '@playwright/test';

// #region video
test.use({ video: 'on' });     // record a video of every test in this file

test('a recorded run', async ({ page }) => {
  await page.goto('/playground/dynamic');
  await page.getByRole('button', { name: 'Track order' }).click();
  await expect(page.getByTestId('order-status')).toHaveText('Delivered');
});
// #endregion
