import { test, expect } from '@playwright/test';

// #region workers
for (const n of [1, 2, 3, 4, 5, 6]) {
  test(`page ${n} of the playground`, async ({ page }, testInfo) => {
    console.log(`test ${n} → worker ${testInfo.workerIndex}`);
    await page.goto('/playground');
    await page.waitForTimeout(1000);              // pretend each test takes a second
    await expect(page.getByRole('heading', { name: 'Practice playground' })).toBeVisible();
  });
}
// #endregion
