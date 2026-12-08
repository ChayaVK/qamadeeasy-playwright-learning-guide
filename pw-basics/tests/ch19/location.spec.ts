import { test, expect } from '@playwright/test';

// #region geo
test.use({
  geolocation: { latitude: 12.9716, longitude: 77.5946 },   // Bengaluru
  permissions: ['geolocation'],                              // say "Allow" in advance
});

test('location', async ({ page }) => {
  await page.goto('/playground/browser-info');
  await page.getByRole('button', { name: 'Find my location' }).click();
  await expect(page.getByTestId('location')).toHaveText('12.9716, 77.5946');
});
// #endregion

// #region offline
test('offline', async ({ page, context }) => {
  await page.goto('/playground/browser-info');
  await context.setOffline(true);
  await expect(page.getByRole('row', { name: /Online/ }).getByRole('cell')).toHaveText('No');
  await context.setOffline(false);
});
// #endregion
