import { test, expect } from '@playwright/test';

test('evaluate: run JavaScript in the page', async ({ page }) => {
  await page.goto('/');
  // #region eval
  const title = await page.evaluate(() => document.title);
  const width = await page.evaluate(() => window.innerWidth);
  const links = await page.evaluate(() => document.querySelectorAll('a').length);
  console.log({ title, width, links });
  // #endregion
  // #region arg
  const doubled = await page.evaluate((n) => n * 2, 21);   // pass a value in
  console.log('Doubled inside the page:', doubled);
  // #endregion
  // #region el
  const heading = page.getByRole('heading', { level: 1 });
  const color = await heading.evaluate((el) => getComputedStyle(el).color);
  console.log('Heading colour:', color);
  // #endregion
});

test('scrolling', async ({ page }) => {
  // #region scroll
  await page.goto('/playground/mouse');
  const far = page.getByRole('button', { name: 'I was below the fold' });
  await expect(far).not.toBeInViewport();
  await far.scrollIntoViewIfNeeded();                     // scroll to an element
  await expect(far).toBeInViewport();
  await page.mouse.wheel(0, -2000);                       // scroll up with the mouse wheel
  await expect(far).not.toBeInViewport();
  // #endregion
});

test('infinite scroll: keep scrolling until everything has loaded', async ({ page }) => {
  // #region infinite
  await page.goto('/playground/infinite-scroll');
  const items = page.getByTestId('feed-item');
  const status = page.getByTestId('feed-status');
  await expect(items).toHaveCount(6);                     // the first batch
  while (!(await status.textContent())?.startsWith('All')) {
    const before = await items.count();
    await page.mouse.wheel(0, 3000);                      // scroll down, like a user
    await expect(items).not.toHaveCount(before);          // wait for the next batch
  }
  await expect(status).toHaveText('All 30 products loaded');
  console.log('Products loaded:', await items.count());
  // #endregion
});

test('shadow DOM: locators go inside on their own', async ({ page }) => {
  // #region shadow
  await page.goto('/playground/shadow-dom');
  await page.getByPlaceholder('Enter coupon').fill('qa10');            // inside the shadow root
  await page.getByRole('button', { name: 'Apply coupon' }).click();
  await expect(page.getByTestId('coupon-message')).toHaveText('Coupon QA10 applied: 10% off');
  console.log('CSS also pierces:', await page.locator('coupon-box input').getAttribute('placeholder'));
  // #endregion
  // #region closed
  console.log('Closed shadow root, buttons found:', await page.getByRole('button', { name: 'Hidden button' }).count());
  // #endregion
});
