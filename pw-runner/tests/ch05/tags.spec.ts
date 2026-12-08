import { test, expect } from '@playwright/test';

// #region tags
test('home page loads', { tag: '@smoke' }, async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/QAMadeEasy Shop/);
});

test('search finds the mouse', { tag: ['@smoke', '@search'] }, async ({ page }) => {
  await page.goto('/products?search=mouse');
  await expect(page.getByTestId('product-card')).toHaveCount(1);
});

test('sort by price, low to high', { tag: '@regression' }, async ({ page }) => {
  await page.goto('/products?sort=price-asc');
  await expect(page.getByTestId('product-card').first()).toBeVisible();
});
// #endregion

// #region annotations
test('known bug: coupon box accepts spaces', {
  annotation: { type: 'issue', description: 'https://jira.example.com/browse/SHOP-142' },
}, async ({ page }) => {
  test.fixme();                                   // don't run it until the bug is fixed
  await page.goto('/cart');
});

test('wishlist page', async ({ page }) => {
  test.skip(true, 'The shop has no wishlist yet');   // skip, with a reason
  await page.goto('/wishlist');
});

test('the 404 page is shown for unknown addresses', async ({ page }) => {
  test.slow();                                    // triple this test's timeout
  await page.goto('/no-such-page');
  await expect(page.getByText(/not found/i).first()).toBeVisible();
});

test('a check that is expected to fail', async ({ page }) => {
  test.fail();                                    // passes only if the test fails
  await page.goto('/');
  await expect(page).toHaveTitle('Wrong title', { timeout: 1000 });
});
// #endregion
