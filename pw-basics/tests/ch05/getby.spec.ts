import { test, expect } from '@playwright/test';

test('the getBy locators on the login page', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
  const button = page.getByRole('button', { name: 'Log in' });
  const link = page.getByRole('link', { name: 'Create an account' });
  console.log('Link goes to:', await link.getAttribute('href'));
  await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
  await page.getByPlaceholder('Your password').fill('Customer@123');
  await expect(page.getByText('New here?')).toBeVisible();              // part of the text
  await expect(page.getByText('Test users', { exact: true })).toBeVisible();  // whole text
  const table = page.getByTestId('test-users');
  console.log('Test users rows:', await table.getByRole('row').count());
  await button.click();
  await expect(page).toHaveURL(/products/);
});

test('six ways to find the same box', async ({ page }) => {
  await page.goto('/playground/locators');
  const ways = [
    page.getByRole('textbox', { name: 'Username' }),
    page.getByLabel('Username'),
    page.getByPlaceholder('Enter username'),
    page.getByTitle('Your login name'),
    page.getByTestId('username-input'),
    page.locator('#loc-user'),
  ];
  for (const box of ways) {
    console.log(await box.getAttribute('id'));
  }
});

test('strict mode: one locator, three buttons', async ({ page }) => {
  await page.goto('/playground/locators');
  const choose = page.getByRole('button', { name: 'Choose plan' });
  console.log('How many match?', await choose.count());
  try {
    await choose.click({ timeout: 2000 });
  } catch (e) {
    console.log((e as Error).message.split('\n').slice(0, 5).join('\n'));
  }
});
