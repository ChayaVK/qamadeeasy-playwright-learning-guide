import { test } from '@playwright/test';
import { expect } from './matchers';

test('a custom matcher for prices', async ({ page }) => {
  await page.goto('/products?search=mouse');
  await expect(page.getByTestId('product-price')).toShowRupees(1499);
});
