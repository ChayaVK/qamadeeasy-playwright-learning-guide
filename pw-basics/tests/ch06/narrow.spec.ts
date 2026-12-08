import { test, expect } from '@playwright/test';

// #region before
test.beforeEach(async ({ page }) => {
  await page.goto('/playground/locators');      // runs before EVERY test in this file
});
// #endregion

test('CSS and XPath', async ({ page }) => {
  // #region css
  await page.locator('#loc-user').fill('by id');                  // id
  await page.locator('.user-field').fill('by class');             // class
  await page.locator('input[name="username"]').fill('by attribute');
  await page.locator('[data-testid="username-input"]').fill('by test id attribute');
  console.log('CSS value:', await page.locator('#loc-user').inputValue());
  // #endregion
  // #region xpath
  await page.locator("//input[@id='loc-user']").fill('by XPath');
  console.log('XPath value:', await page.locator('xpath=//input[@id="loc-user"]').inputValue());
  // #endregion
});

test('exact text and similar text', async ({ page }) => {
  // #region exact
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByTestId('last-save')).toHaveText('Save');
  await page.getByRole('button', { name: 'Save draft' }).click();
  await expect(page.getByTestId('last-save')).toHaveText('Save draft');
  console.log('Buttons whose name contains "Save":', await page.getByRole('button', { name: 'Save' }).count());
  // #endregion
});

test('filter, chain and pick', async ({ page }) => {
  // #region filter
  const plans = page.getByTestId('plan');
  console.log('Plans:', await plans.count());

  const pro = plans.filter({ hasText: 'Pro' });                    // the card that mentions "Pro"
  await pro.getByRole('button', { name: 'Choose plan' }).click();   // the button inside that card
  await expect(page.getByTestId('chosen-plan')).toHaveText('Pro');
  // #endregion
  // #region has
  const phone = plans.filter({ has: page.getByText('Phone support') });
  await phone.getByRole('button').click();
  await expect(page.getByTestId('chosen-plan')).toHaveText('Team');
  // #endregion
  // #region nth
  await plans.first().getByRole('button').click();
  console.log('first():', await page.getByTestId('chosen-plan').textContent());
  await plans.nth(1).getByRole('button').click();                  // counting starts at 0
  console.log('nth(1):', await page.getByTestId('chosen-plan').textContent());
  await plans.last().getByRole('button').click();
  console.log('last():', await page.getByTestId('chosen-plan').textContent());
  // #endregion
  // #region all
  console.log('All plan names:', await plans.locator('h3').allTextContents());
  // #endregion
});
