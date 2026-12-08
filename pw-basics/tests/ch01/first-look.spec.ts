import { test, expect } from '@playwright/test';

// #region first
test('a customer can log in to the shop', async ({ page }) => {
  await page.goto('/login');                                          // open the login page

  await page.getByLabel('Email').fill('customer@qamadeeasy.shop');    // find the box by its label, type
  await page.getByLabel('Password').fill('Customer@123');
  await page.getByRole('button', { name: 'Log in' }).click();         // find the button by what users see

  await expect(page).toHaveTitle('Products | QAMadeEasy Shop');       // check: waits until it's true
  await expect(page.getByText('Hi, Asha')).toBeVisible();
});
// #endregion
