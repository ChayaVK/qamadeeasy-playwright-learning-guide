import { test, expect } from '@playwright/test';

test('open pages and read them', async ({ page }) => {
  await page.goto('/');
  console.log('Title:', await page.title());
  console.log('URL:', page.url());
  const html = await page.content();
  console.log('Mentions QAMadeEasy?', html.includes('QAMadeEasy'));

  await page.goto('/products');
  console.log('Now on:', await page.title());
  await page.goBack();                       // browser Back button
  console.log('After back:', await page.title());
  await page.goForward();                    // browser Forward button
  console.log('After forward:', await page.title());
  await page.reload();                       // browser Reload button
  console.log('After reload:', page.url());

  await expect(page).toHaveTitle('Products | QAMadeEasy Shop');
  await expect(page).toHaveURL('/products');          // baseURL is added for you
  await expect(page).toHaveURL(/products/);           // or match part of it
});

test('window size', async ({ page }) => {
  console.log('Starts at:', page.viewportSize());
  await page.setViewportSize({ width: 390, height: 844 });   // a phone-sized window
  await page.goto('/');
  console.log('Now:', page.viewportSize());
});

test('wait for a page you did not open yourself', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
  await page.getByLabel('Password').fill('Customer@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.waitForURL('**/products');       // wait for the redirect to finish
  console.log('Redirected to:', page.url());
});
