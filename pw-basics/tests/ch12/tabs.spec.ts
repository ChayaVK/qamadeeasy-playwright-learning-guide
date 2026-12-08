import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/windows');
});

test('a link that opens a new tab', async ({ page, context }) => {
  // #region tab
  const tabPromise = context.waitForEvent('page');             // 1. start listening
  await page.getByRole('link', { name: 'Open terms in a new tab' }).click();   // 2. click
  const terms = await tabPromise;                              // 3. get the new tab
  await terms.waitForLoadState();

  await expect(terms).toHaveTitle(/Terms/);
  await expect(terms.getByTestId('terms-text')).toContainText('opened in a new tab');
  console.log('Tabs open:', context.pages().length);

  await terms.close();                                         // close it
  await expect(page.getByRole('heading', { name: 'New tabs and popups' })).toBeVisible();
  console.log('Tabs open:', context.pages().length);
  // #endregion
});

test('a popup window that sends a message back', async ({ page }) => {
  // #region popup
  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Open help popup' }).click();
  const help = await popupPromise;

  await help.getByLabel('Your question').fill('Where is my order?');
  await help.getByRole('button', { name: 'Send and close' }).click();   // the popup closes itself
  await expect(page.getByTestId('popup-message')).toHaveText('Question: Where is my order?');
  console.log('Popup closed?', help.isClosed());
  // #endregion
});

test('open your own second tab', async ({ page, context }) => {
  // #region own
  const second = await context.newPage();          // same context: same login, same cookies
  await second.goto('/products');
  await page.bringToFront();                       // show the first tab again
  console.log('First:', await page.title(), '| Second:', await second.title());
  // #endregion
});
