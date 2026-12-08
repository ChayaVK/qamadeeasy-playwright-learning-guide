import { test, expect, devices } from '@playwright/test';

// #region phone
test.use({ ...devices['Pixel 7'] });       // the screen, touch and user agent of a Pixel 7 phone

test('the shop on a phone', async ({ page }) => {
  await page.goto('/playground/browser-info');
  const info = page.getByTestId('browser-info');
  console.log('Window size:', await info.getByRole('row', { name: /Window size/ }).getByRole('cell').textContent());
  console.log('Touch screen:', await info.getByRole('row', { name: /Touch/ }).getByRole('cell').textContent());
  await expect(info.getByRole('row', { name: /User agent/ })).toContainText('Android');
});
// #endregion
