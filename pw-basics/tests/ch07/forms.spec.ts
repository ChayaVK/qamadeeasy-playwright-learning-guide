import { test, expect } from '@playwright/test';

test('fill every kind of form control', async ({ page }) => {
  await page.goto('/playground/forms');
  await page.getByLabel('Name').fill('Asha Rao');
  await page.getByLabel('Email').fill('asha@example.com');
  await page.getByLabel('Age').fill('29');
  await page.getByLabel('Joining date').fill('2026-12-01');   // dates are always YYYY-MM-DD
  await page.getByLabel('About you').fill('Manual tester learning Playwright.');
  await page.getByLabel('Fresher').check();
  await page.getByLabel('Playwright').check();
  await page.getByLabel('Postman').check();
  await page.getByLabel('Postman').uncheck();
  await page.getByRole('switch', { name: 'Notify me about new lessons' }).setChecked(true);
  await page.getByLabel(/Hours of practice/).fill('12');
  console.log('Fresher checked?', await page.getByLabel('Fresher').isChecked());
  console.log('Employee ID:', await page.getByLabel('Employee ID').inputValue());
  await expect(page.getByLabel('Employee ID')).not.toBeEditable();  // read-only
  await expect(page.getByLabel('Referral code')).toBeDisabled();
  await page.getByRole('button', { name: 'Submit' }).click();
  console.log(await page.getByTestId('submitted-data').textContent());
});

test('clear and type key by key', async ({ page }) => {
  await page.goto('/playground/forms');
  const name = page.getByLabel('Name');
  await name.fill('Wrong name');
  await name.clear();
  await name.pressSequentially('Asha', { delay: 50 });   // one key at a time, like a person
  await name.press('Tab');                                // then move to the next field
  console.log('Name now:', await name.inputValue());
});

test('dropdowns: select, multi-select, custom and autocomplete', async ({ page }) => {
  await page.goto('/playground/dropdowns');
  await page.getByLabel('Country').selectOption('IN');                  // by value
  await expect(page.getByTestId('country-value')).toHaveText('India');
  await page.getByLabel('Country').selectOption({ label: 'Australia' }); // by visible text
  await expect(page.getByTestId('country-value')).toHaveText('Australia');
  await page.getByLabel(/Skills/).selectOption(['Playwright', 'SQL']);
  await expect(page.getByTestId('skills-value')).toHaveText('Playwright, SQL');
  await page.getByRole('button', { name: /Delivery speed/ }).click();   // open it
  await page.getByRole('option', { name: 'Express (2 days)' }).click(); // pick an option
  await expect(page.locator('#cdd-value')).toHaveText('Express (2 days)');
  await page.getByRole('combobox', { name: 'City' }).fill('Be');
  await page.getByRole('option', { name: 'Bengaluru' }).click();       // waits for the list
  await expect(page.getByTestId('city-value')).toHaveText('Bengaluru');
});
