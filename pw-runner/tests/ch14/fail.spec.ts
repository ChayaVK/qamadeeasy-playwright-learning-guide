import { test, expect } from '@playwright/test';

test('searching "mouse" shows one product', async ({ page }) => {
  await page.goto('/products?search=mouse');
  await expect(page.getByTestId('product-card')).toHaveCount(1);    // the guide expects 2 to make it fail; fixed here
});
