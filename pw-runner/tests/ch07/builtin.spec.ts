import { test, expect } from '@playwright/test';

// #region builtin
test('the built-in fixtures', async ({ page, context, browser, browserName, request, baseURL }, testInfo) => {
  console.log('browserName:', browserName);
  console.log('baseURL:', baseURL);
  console.log('browser version:', browser.version().split('.')[0]);
  console.log('pages in my context:', context.pages().length, '| same page?', context.pages()[0] === page);
  const health = await request.get('/api/health');          // an API call, no browser needed
  console.log('API health:', (await health.json()).status);
  console.log('test title:', testInfo.title, '| project:', testInfo.project.name);
});
// #endregion

// #region use
test.describe('in German', () => {
  test.use({ locale: 'de-DE' });                // change a built-in option for this group
  test('prices use German format', async ({ page }) => {
    await page.goto('/playground/browser-info');
    await expect(page.getByRole('row', { name: /Price format/ })).toContainText('24.999,00');
  });
});
// #endregion
