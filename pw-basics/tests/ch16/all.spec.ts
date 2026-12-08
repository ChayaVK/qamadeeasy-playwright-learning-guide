import { test, expect } from '@playwright/test';

test('loop over rows with all()', async ({ page }) => {
  await page.goto('/playground/tables');
  // #region all
  await expect(page.locator('tbody tr')).toHaveCount(5);      // wait until the rows are there
  for (const row of await page.locator('tbody tr').all()) {
    const cells = row.getByRole('cell');
    const name = await cells.nth(1).textContent();
    const failed = Number(await cells.nth(4).textContent());
    if (failed > 0) console.log(`${name} has ${failed} failed test(s)`);
  }
  // #endregion
  // #region evalall
  const total = await page.locator('tbody tr td:nth-child(4)').evaluateAll(
    (cells) => cells.reduce((sum, td) => sum + Number(td.textContent), 0),
  );
  console.log('Passed on this page, added up in the browser:', total);
  // #endregion
});
