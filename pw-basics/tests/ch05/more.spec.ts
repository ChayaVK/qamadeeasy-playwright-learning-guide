import { test, expect } from '@playwright/test';

test('getByAltText: images by their description', async ({ page }) => {
  // #region alt
  await page.goto('/playground/hover');
  const phone = page.getByAltText('Nova X1 Phone');
  await expect(phone).toBeVisible();
  console.log('Image file:', await phone.getAttribute('src'));
  // #endregion
});

test('getByRole options', async ({ page }) => {
  // #region options
  await page.goto('/playground/forms');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Form controls');   // the <h1>
  console.log('Checked radios:', await page.getByRole('radio', { checked: true }).count());

  await page.goto('/playground/dropdowns');
  const speed = page.getByRole('button', { name: /Delivery speed/, expanded: false });  // closed
  await speed.click();
  await expect(page.getByRole('button', { name: /Delivery speed/, expanded: true })).toBeVisible();

  await page.goto('/login');
  await page.getByRole('button', { name: 'Show' }).click();
  await expect(page.getByRole('button', { name: 'Hide', pressed: true })).toBeVisible();
  // #endregion
});

test('old-style code you will still meet', async ({ page }) => {
  // #region old
  await page.goto('/login');
  // Old style: page.fill / page.click take a selector; page.$ returns an ElementHandle (or null)
  await page.fill('#email', 'customer@qamadeeasy.shop');
  const handle = await page.$('#password');
  await handle?.fill('Customer@123');
  await page.click('#login-button');
  await page.waitForSelector('text=Hi, Asha');
  await expect(page.getByText('Hi, Asha')).toBeVisible();
  // #endregion
});
