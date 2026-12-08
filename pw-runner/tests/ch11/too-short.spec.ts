import { test, expect } from '@playwright/test';

test('a test with enough time', async ({ page }) => {
  test.setTimeout(15_000);   // the guide uses 3_000 to make it run out of time; fixed here
  await page.goto('/playground/dynamic');
  await page.getByRole('button', { name: 'Load the report' }).click();
  await expect(page.getByTestId('report')).toBeVisible({ timeout: 10_000 });   // needs 3+ seconds
});
