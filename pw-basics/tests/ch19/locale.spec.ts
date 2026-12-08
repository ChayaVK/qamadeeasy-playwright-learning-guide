import { test, expect } from '@playwright/test';

// #region locale
test.use({
  locale: 'de-DE',                   // German language and number format
  timezoneId: 'Europe/Berlin',
  colorScheme: 'dark',
});

test('a German user, in Berlin, in dark mode', async ({ page }) => {
  await page.goto('/playground/browser-info');
  const cell = (name: RegExp) => page.getByRole('row', { name }).getByRole('cell');
  console.log('Language:', await cell(/Language/).textContent());
  console.log('Time zone:', await cell(/Time zone/).textContent());
  console.log('Price format:', await cell(/Price format/).textContent());
  await expect(cell(/Color scheme/)).toHaveText('Dark');
});
// #endregion
