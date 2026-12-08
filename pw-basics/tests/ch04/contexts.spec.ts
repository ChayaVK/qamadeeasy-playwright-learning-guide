import { test, expect } from '@playwright/test';

// #region two
test('two customers, two separate contexts', async ({ browser }) => {
  const asha = await browser.newContext();        // like one incognito window
  const ravi = await browser.newContext();        // a second, completely separate one
  const ashaPage = await asha.newPage();
  const raviPage = await ravi.newPage();

  await ashaPage.goto('/login');
  await ashaPage.getByLabel('Email').fill('customer@qamadeeasy.shop');
  await ashaPage.getByLabel('Password').fill('Customer@123');
  await ashaPage.getByRole('button', { name: 'Log in' }).click();
  await expect(ashaPage.getByText('Hi, Asha')).toBeVisible();

  await raviPage.goto('/products');
  await expect(raviPage.getByRole('link', { name: 'Log in' })).toBeVisible();  // not logged in
  console.log('Asha cookies:', (await asha.cookies()).length, '| Ravi cookies:', (await ravi.cookies()).length);

  await asha.close();
  await ravi.close();
});
// #endregion
