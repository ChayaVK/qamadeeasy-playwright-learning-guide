import { test, expect } from '@playwright/test';

// #region flaky
test('the flaky API (fails about half the time)', async ({ page }, testInfo) => {
  // Left out of full runs, because it fails on purpose about half the time. To watch it (Part 3, Chapter 10):
  // PowerShell: $env:FLAKY='1'; npx playwright test tests/ch10/flaky.spec.ts --retries=3
  test.skip(!process.env.FLAKY, 'set FLAKY=1 to run this demo');
  console.log(`attempt ${testInfo.retry + 1}`);
  await page.goto('/playground/flaky');
  await page.getByRole('button', { name: 'Call the flaky API' }).click();
  await expect(page.getByTestId('flaky-result')).toHaveText('Success');
});
// #endregion
