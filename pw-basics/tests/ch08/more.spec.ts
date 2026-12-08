import { test, expect } from '@playwright/test';

test('more checks on the form and dropdown pages', async ({ page }) => {
  await page.goto('/playground/forms');
  // #region more
  const name = page.getByLabel('Name');
  await expect(name).toBeEmpty();                              // nothing typed yet
  await expect(name).toHaveId('f-name');
  await expect(name).toHaveRole('textbox');
  await expect(name).toHaveAccessibleName('Name');             // what a screen reader announces
  await expect(page.getByLabel('Mid-level')).toBeChecked();
  await expect(page.getByLabel('Fresher')).toBeChecked({ checked: false });   // = not ticked
  await expect(page.getByRole('button', { name: 'Submit' })).toContainClass('btn-primary');
  await expect(page.getByRole('button', { name: 'Submit' })).toHaveCSS('cursor', 'pointer');
  // #endregion
  // #region attached
  await page.goto('/playground/dropdowns');
  const list = page.locator('#cdd-list');
  await expect(list).toBeAttached();                           // in the HTML…
  await expect(list).toBeHidden();                             // …but not shown
  await page.getByLabel(/Skills/).selectOption(['Playwright', 'SQL']);
  await expect(page.getByLabel(/Skills/)).toHaveValues(['Playwright', 'SQL']);   // a multi-select
  // #endregion
});
