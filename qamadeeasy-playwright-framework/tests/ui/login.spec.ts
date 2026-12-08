import { test, expect } from '../../fixtures';

// #region fresh
test.describe('login page', () => {
  test.use({ storageState: { cookies: [], origins: [] } }); // start logged out

  test('a customer can log in', { tag: '@smoke' }, async ({ loginPage, account, page }) => {
    await loginPage.open();
    await loginPage.login(account.email, account.password);
    await expect(page).toHaveURL(/\/products/);
    await expect(loginPage.header.userMenu).toContainText('Hi,');
  });

  test('a wrong password is refused', async ({ loginPage, account }) => {
    await loginPage.open();
    await loginPage.login(account.email, 'Wrong@123');
    await expect(loginPage.error).toHaveText('Email or password is incorrect');
  });
});
// #endregion
