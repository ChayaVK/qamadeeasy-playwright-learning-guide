import { test, expect } from '../../fixtures';

// #region admin
test.describe('admin panel', () => {
  test.use({ storageState: '.auth/admin.json' }); // the session saved by the setup project

  test('the admin sees the users list', { tag: '@admin' }, async ({ page }) => {
    await page.goto('/admin/users');
    await expect(page).toHaveTitle(/Admin · Users/);
    await expect(page.getByTestId('users-table')).toBeVisible();
    await expect(page.getByTestId('user-row')).toHaveCount(10); // 10 users per page
    await expect(page.getByTestId('access-denied')).toBeHidden();
  });
});
// #endregion

// #region denied
test('a customer is turned away from the admin panel', { tag: '@admin' }, async ({ page }) => {
  await page.goto('/admin/users'); // this worker's customer is logged in
  await expect(page.getByTestId('access-denied')).toContainText('Access denied');
});
// #endregion
