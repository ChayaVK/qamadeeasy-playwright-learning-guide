import { test, expect } from '@playwright/test';

test('wrong expected title (fails on purpose)', async ({ page }) => {
  await page.goto('/login');
  await expect(page).toHaveTitle('Log in | QAMadeEasy Shop');   // the guide shows 'Sign in' to make it fail; fixed here
});
