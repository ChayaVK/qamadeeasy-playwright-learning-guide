import { expect } from '../fixtures';
import { Given, When, Then } from './fixtures';

// #region login
Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.open();
});

When('I log in with my email and password', async ({ loginPage, account }) => {
  await loginPage.login(account.email, account.password);
});

When('I log in with my email and the password {string}', async ({ loginPage, account }, password: string) => {
  await loginPage.login(account.email, password);
});

Then('I am taken to the products page', async ({ page }) => {
  await expect(page).toHaveURL(/\/products/);
});

Then('the header greets me', async ({ loginPage }) => {
  await expect(loginPage.header.userMenu).toContainText('Hi,');
});

Then('I see the error {string}', async ({ loginPage }, message: string) => {
  await expect(loginPage.error).toHaveText(message);
});

Then('I am still on the login page', async ({ page }) => {
  await expect(page).toHaveURL(/\/login/);
});
// #endregion
