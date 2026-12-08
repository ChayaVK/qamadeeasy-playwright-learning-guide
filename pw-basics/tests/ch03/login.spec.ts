import { test, expect } from '@playwright/test';

// #region good
test('customer logs in and sees the products page', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
  await page.getByLabel('Password').fill('Customer@123');
  await page.getByRole('button', { name: 'Log in' }).click();

  await expect(page).toHaveURL(/\/products/);
  await expect(page.getByText('Hi, Asha')).toBeVisible();
});
// #endregion

// #region locked
test('a locked account sees an error message', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('locked@qamadeeasy.shop');
  await page.getByLabel('Password').fill('Locked@123');
  await page.getByRole('button', { name: 'Log in' }).click();

  await expect(page.getByTestId('login-error')).toContainText('locked');
  await expect(page).toHaveURL(/\/login/);      // still on the login page
});
// #endregion
