import { test, expect } from '@playwright/test';

// #region loop
const searches = [
  { term: 'mouse', results: 1 },
  { term: 'phone', results: 8 },
  { term: 'zzz', results: 0 },
];

for (const { term, results } of searches) {
  test(`search "${term}" finds ${results} product(s)`, async ({ page }) => {
    await page.goto(`/products?search=${term}`);
    if (results === 0) {
      await expect(page.getByTestId('no-results')).toBeVisible();
    } else {
      await expect(page.getByTestId('product-card')).toHaveCount(results);
    }
  });
}
// #endregion

// #region users
const badLogins = [
  { why: 'a wrong password', email: 'customer@qamadeeasy.shop', password: 'nope', error: 'Email or password is incorrect' },
  { why: 'a locked account', email: 'locked@qamadeeasy.shop', password: 'Locked@123', error: 'locked' },
  { why: 'an unknown email', email: 'nobody@qamadeeasy.shop', password: 'Customer@123', error: 'Email or password is incorrect' },
];

test.describe('login is refused', () => {
  for (const row of badLogins) {
    test(`for ${row.why}`, async ({ page }) => {
      await page.goto('/login');
      await page.getByLabel('Email').fill(row.email);
      await page.getByLabel('Password').fill(row.password);
      await page.getByRole('button', { name: 'Log in' }).click();
      await expect(page.getByTestId('login-error')).toContainText(row.error);
    });
  }
});
// #endregion
