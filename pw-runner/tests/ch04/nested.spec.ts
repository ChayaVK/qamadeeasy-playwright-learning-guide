import { test, expect } from '@playwright/test';

// #region nested
test.describe('login page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test.describe('with good details', () => {
    test('customer reaches products', async ({ page }) => {
      await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
      await page.getByLabel('Password').fill('Customer@123');
      await page.getByRole('button', { name: 'Log in' }).click();
      await expect(page).toHaveURL(/products/);
    });
  });

  test.describe('with bad details', () => {
    test('empty form shows two errors', async ({ page }) => {
      await page.getByRole('button', { name: 'Log in' }).click();
      await expect(page.getByText('Email is required')).toBeVisible();
      await expect(page.getByText('Password is required')).toBeVisible();
    });

    test('locked account is refused', async ({ page }) => {
      await page.getByLabel('Email').fill('locked@qamadeeasy.shop');
      await page.getByLabel('Password').fill('Locked@123');
      await page.getByRole('button', { name: 'Log in' }).click();
      await expect(page.getByTestId('login-error')).toContainText('locked');
    });
  });
});
// #endregion
