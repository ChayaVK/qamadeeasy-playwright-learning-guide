import { test, expect } from '@playwright/test';

test('parent, sibling and the extra CSS you will see', async ({ page }) => {
  await page.goto('/playground/locators');
  // #region parent
  const box = page.getByLabel('Username');
  const field = box.locator('..');                             // its parent element
  console.log('Parent class:', await field.getAttribute('class'));

  const label = box.locator('xpath=preceding-sibling::label');  // the sibling just before it
  console.log('Label text:', await label.textContent());
  // #endregion
  // #region extras
  console.log(await page.locator('article:has-text("Team") h3').textContent());   // :has-text()
  console.log(await page.locator('button:visible').count(), 'visible buttons');     // :visible
  await page.locator('article >> text=Pro').first().click();                        // >> chains
  console.log(await page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Pro' }) }).count());
  // #endregion
});
