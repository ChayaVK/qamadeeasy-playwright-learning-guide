import { test, expect } from '@playwright/test';

// #region steps
test('steps with names, and a value from a step', async ({ page }) => {
  await test.step('open the shop', async () => {
    await page.goto('/');
  });
  const count = await test.step('search for buds', async () => {
    await page.getByRole('searchbox', { name: 'Search products' }).fill('buds');
    await page.getByRole('searchbox', { name: 'Search products' }).press('Enter');
    await expect(page.getByTestId('product-card').first()).toBeVisible();
    return page.getByTestId('product-card').count();
  });
  await test.step('check the result count', async () => {
    expect(count).toBeGreaterThan(0);
  }, { box: true });                // box: a failure points at this line, not inside the step
});
// #endregion
