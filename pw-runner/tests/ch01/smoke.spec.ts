import { test, expect } from '@playwright/test';

// #region smoke
test('home page loads', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/QAMadeEasy Shop/);
});

test('products page lists products', async ({ page }) => {
  await page.goto('/products');
  await expect(page.getByTestId('product-card')).toHaveCount(9);
});
// #endregion
