import { test, expect } from '@playwright/test';

// #region poll
test('expect.poll: retry any value', async ({ request }) => {
  await expect.poll(async () => {
    const response = await request.get('/api/test/flaky');
    return response.status();
  }, { message: 'the flaky API should answer 200 at some point', timeout: 10_000 }).toBe(200);
});
// #endregion

// #region topass
test('toPass: retry a whole block', async ({ page }) => {
  await page.goto('/playground/flaky');
  await expect(async () => {
    await page.getByRole('button', { name: 'Call the flaky API' }).click();
    await expect(page.getByTestId('flaky-result')).toHaveText('Success', { timeout: 1000 });
  }).toPass({ timeout: 15_000 });
});
// #endregion
