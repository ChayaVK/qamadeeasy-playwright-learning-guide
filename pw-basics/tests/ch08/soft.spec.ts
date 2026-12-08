import { test, expect } from '@playwright/test';

test('soft checks report every problem', async ({ page }) => {
  await page.goto('/products?search=mouse');
  await expect.soft(page.getByTestId('product-name')).toHaveText('Aero Wireless Mouse');
  await expect.soft(page.getByTestId('product-price')).toContainText('1,499');   // the guide uses '999' to make it fail; fixed here
  await expect.soft(page).toHaveTitle('Products | QAMadeEasy Shop');   // the guide uses 'Mice' to make it fail; fixed here
  console.log('Still running after two failed soft checks');
});
