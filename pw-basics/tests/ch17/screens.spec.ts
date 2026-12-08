import { test, expect } from '@playwright/test';

test('screenshots', async ({ page }) => {
  await page.goto('/products');
  // #region shot
  await page.screenshot({ path: 'screenshots/products.png' });                    // what's visible
  await page.screenshot({ path: 'screenshots/products-full.png', fullPage: true }); // the whole page
  await page.getByTestId('product-card').first().screenshot({ path: 'screenshots/first-card.png' });
  // #endregion
  // #region mask
  await page.screenshot({
    path: 'screenshots/products-masked.png',
    mask: [page.getByTestId('product-price')],   // cover changing values with a pink box
    animations: 'disabled',                       // stop CSS animations first
  });
  // #endregion
  // #region attach
  await test.info().attach('products page', {
    body: await page.screenshot(),
    contentType: 'image/png',
  });
  // #endregion
});

test('cookies', async ({ page, context }) => {
  // #region cookies
  await page.goto('/playground/storage');
  await page.getByRole('button', { name: 'Accept' }).click();
  await page.getByRole('button', { name: 'Set theme cookie' }).click();

  const cookies = await context.cookies();
  console.log(cookies.map((c) => `${c.name}=${c.value}`));

  await context.clearCookies({ name: 'theme' });                 // delete one cookie
  await context.addCookies([{ name: 'consent', value: 'rejected', url: 'http://localhost:3000' }]);
  await page.reload();
  await expect(page.getByTestId('cookie-banner')).toBeHidden();  // the page saw our cookie
  // #endregion
});

test('local and session storage', async ({ page }) => {
  // #region storage
  await page.goto('/playground/storage');
  await page.getByRole('button', { name: 'Save to local storage' }).click();
  console.log('localStorage recentSearch =', await page.localStorage.getItem('recentSearch'));

  await page.sessionStorage.setItem('step', 'review');       // write it yourself
  await page.reload();
  await expect(page.getByTestId('storage-view')).toContainText('"step": "review"');
  console.log('All local storage items:', await page.localStorage.items());
  // #endregion
  // #region evaluate
  const same = await page.evaluate(() => localStorage.getItem('recentSearch'));   // the older way
  // #endregion
  expect(same).toBe('nova phone');
});

test('save a logged-in state and reuse it', async ({ page, browser }) => {
  // #region state
  await page.goto('/login');
  await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
  await page.getByLabel('Password').fill('Customer@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByText('Hi, Asha')).toBeVisible();
  await page.context().storageState({ path: '.auth/asha.json' });    // cookies + storage, saved

  const asha = await browser.newContext({ storageState: '.auth/asha.json' });
  const fresh = await asha.newPage();
  await fresh.goto('/products');
  await expect(fresh.getByText('Hi, Asha')).toBeVisible();            // logged in, no login steps
  await asha.close();
  // #endregion
});
