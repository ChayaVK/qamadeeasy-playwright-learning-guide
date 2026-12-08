import { test as base, expect, Page } from '@playwright/test';

// #region types
export type Shopper = { email: string; password: string; firstName: string };
export type ShopOptions = { shopper: Shopper };                    // options can be set in the config

type ShopFixtures = ShopOptions & {
  loggedInPage: Page;                                                // a page that starts logged in
  cartIsEmpty: void;                                                 // an "auto" fixture
};
type WorkerFixtures = {
  runId: string;                                                     // one value per worker
};
// #endregion

// #region extend
export const test = base.extend<ShopFixtures, WorkerFixtures>({
  shopper: [{ email: 'customer@qamadeeasy.shop', password: 'Customer@123', firstName: 'Asha' }, { option: true }],

  loggedInPage: async ({ page, shopper }, use) => {
    // setup: everything before use() runs before the test
    await page.goto('/login');
    await page.getByLabel('Email').fill(shopper.email);
    await page.getByLabel('Password').fill(shopper.password);
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByText(`Hi, ${shopper.firstName}`)).toBeVisible();

    await use(page);                    // the test runs here, with this page

    // teardown: everything after use() runs after the test
    await page.goto('/cart');
  },

  cartIsEmpty: [async ({ request, shopper }, use) => {
    const login = await request.post('/api/auth/login', { data: { email: shopper.email, password: shopper.password } });
    const { token } = await login.json();
    await request.delete('/api/cart', { headers: { Authorization: `Bearer ${token}` } });   // empty it through the API
    await use();
  }, { auto: true }],                   // runs for every test, even if the test doesn't ask for it

  runId: [async ({}, use) => {
    await use(`run-${Date.now()}`);
  }, { scope: 'worker' }],
});

export { expect };
// #endregion
