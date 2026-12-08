import { test, expect } from '@playwright/test';

test('checks on the products page', async ({ page }) => {
  await page.goto('/products?search=mouse');
  // #region page
  await expect(page).toHaveTitle(/Products/);
  await expect(page).toHaveURL(/search=mouse/);
  // #endregion
  // #region element
  const count = page.getByTestId('result-count');
  await expect(count).toBeVisible();
  await expect(count).toHaveText('Showing 1–1 of 1 products for "mouse"');   // whole text
  await expect(count).toContainText('of 1 products');                        // part of it
  await expect(page.getByTestId('product-card')).toHaveCount(1);
  await expect(page.getByTestId('product-name')).toHaveText('Aero Wireless Mouse');
  await expect(page.getByTestId('no-results')).toBeHidden();                 // not shown
  // #endregion
  // #region attr
  const search = page.getByRole('searchbox', { name: 'Search products' });
  await expect(search).toHaveValue('mouse');
  await expect(search).toHaveAttribute('placeholder', 'Search products');
  await expect(search).toBeEditable();
  // #endregion
  // #region not
  await expect(page.getByTestId('product-name')).not.toHaveText('Pixel Phone');
  await expect(page.getByRole('link', { name: 'Log in' })).not.toBeHidden();
  // #endregion
});

test('a list of texts in order', async ({ page }) => {
  // #region list
  await page.goto('/playground/locators');
  await expect(page.getByTestId('plan').locator('h3')).toHaveText(['Basic', 'Pro', 'Team']);
  // #endregion
});

test('value checks: the plain expect', async ({ page }) => {
  // #region plain
  await page.goto('/products?search=mouse');
  const name = await page.getByTestId('product-name').textContent();   // read it once
  const price = await page.getByTestId('product-price').textContent();
  console.log('Name:', name, '| Price:', price);

  expect(name).toBe('Aero Wireless Mouse');           // equal
  expect(price).toContain('1,499');                   // contains
  expect(name?.length).toBeGreaterThan(5);            // numbers
  expect(['Phones', 'Audio']).toContain('Audio');     // arrays
  expect({ qty: 2, size: 'M' }).toEqual({ qty: 2, size: 'M' });   // objects, field by field
  // #endregion
});

test('custom timeout and message', async ({ page }) => {
  // #region timeout
  await page.goto('/playground/dynamic');
  await page.getByRole('button', { name: 'Load the report' }).click();
  await expect(page.getByTestId('report'), 'the report should load').toBeVisible({ timeout: 10_000 });
  // #endregion
});
