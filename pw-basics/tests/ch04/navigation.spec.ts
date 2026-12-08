import { test, expect } from '@playwright/test';

test('open pages and read them', async ({ page }) => {
  // #region read
  await page.goto('/');
  console.log('Title:', await page.title());
  console.log('URL:', page.url());
  const html = await page.content();
  console.log('Mentions QAMadeEasy?', html.includes('QAMadeEasy'));
  // #endregion

  // #region move
  await page.goto('/products');
  console.log('Now on:', await page.title());
  await page.goBack();                       // browser Back button
  await expect(page).toHaveURL('/');         // back on the home page before the next step
  console.log('After back:', await page.title());
  await page.goForward();                    // browser Forward button
  await expect(page).toHaveURL('/products');
  console.log('After forward:', await page.title());
  await page.reload();                       // browser Reload button
  console.log('After reload:', page.url());
  // #endregion

  // #region check
  await expect(page).toHaveTitle('Products | QAMadeEasy Shop');
  await expect(page).toHaveURL('/products');          // baseURL is added for you
  await expect(page).toHaveURL(/products/);           // or match part of it
  // #endregion
});

test('window size', async ({ page }) => {
  // #region size
  console.log('Starts at:', page.viewportSize());
  await page.setViewportSize({ width: 390, height: 844 });   // a phone-sized window
  await page.goto('/');
  console.log('Now:', page.viewportSize());
  // #endregion
});

test('wait for a page you did not open yourself', async ({ page }) => {
  // #region waiturl
  await page.goto('/login');
  await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
  await page.getByLabel('Password').fill('Customer@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.waitForURL('**/products');       // wait for the redirect to finish
  console.log('Redirected to:', page.url());
  // #endregion
});
