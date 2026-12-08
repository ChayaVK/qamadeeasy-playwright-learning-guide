import { test, expect } from '@playwright/test';
test('the flaky API (fails about half the time)', async ({ page }, testInfo) => {
  console.log(`attempt ${testInfo.retry + 1}`);
  await page.goto('/playground/flaky');
  await page.getByRole('button', { name: 'Call the flaky API' }).click();
  await expect(page.getByTestId('flaky-result')).toHaveText('Success');
});
