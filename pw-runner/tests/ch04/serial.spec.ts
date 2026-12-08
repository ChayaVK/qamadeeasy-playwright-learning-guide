import { test, expect, Page } from '@playwright/test';

// #region serial
test.describe.configure({ mode: 'serial' });     // in order, one at a time; stop at the first failure

let page: Page;                                  // shared by the tests below

test.beforeAll(async ({ browser }) => {
  page = await browser.newPage();
});
test.afterAll(async () => {
  await page.close();
});

test('step 1: log in', async () => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('customer2@qamadeeasy.shop');
  await page.getByLabel('Password').fill('Customer@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByText('Hi, Ravi')).toBeVisible();
});

test('step 2: still logged in on the orders page', async () => {
  await page.goto('/orders');
  await expect(page.getByRole('heading', { name: 'My orders' })).toBeVisible();
});
// #endregion
