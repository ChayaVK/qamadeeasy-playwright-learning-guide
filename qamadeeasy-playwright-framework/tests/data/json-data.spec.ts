import { test, expect } from '../../fixtures';
import { readJson } from '../../utils/json';
import { newCustomer } from '../../utils/factory';

test.use({ storageState: { cookies: [], origins: [] } });

// #region json
type BadLogin = { case: string; email: string; password: string; error: string };
const badLogins = readJson<BadLogin[]>('data/bad-logins.json');

for (const row of badLogins) {
  test(`login refused: ${row.case}`, async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(row.email, row.password);
    await expect(loginPage.error).toContainText(row.error);
  });
}
// #endregion

// #region faker
test('a brand-new customer can register', async ({ page }) => {
  const customer = newCustomer();
  console.log('New customer:', customer.name, customer.email);

  await page.goto('/register');
  await page.getByLabel('Full name').fill(customer.name);
  await page.getByLabel('Email').fill(customer.email);
  await page.getByLabel('Password', { exact: true }).fill(customer.password);
  await page.getByLabel('Confirm password').fill(customer.password);
  await page.getByLabel('I agree to the terms').check();
  await page.getByRole('button', { name: 'Create account' }).click();
  await expect(page).toHaveURL(/login\?registered=1/);
});
// #endregion
