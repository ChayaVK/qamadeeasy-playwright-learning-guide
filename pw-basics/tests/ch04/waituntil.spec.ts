import { test, expect } from '@playwright/test';

test('what goto waits for', async ({ page }) => {
  // #region until
  await page.goto('/products', { waitUntil: 'domcontentloaded' });   // HTML read; images may still load
  await page.goto('/products');                                        // default: 'load'
  await page.goto('/products', { waitUntil: 'commit' });               // the server has started answering
  await expect(page.getByTestId('product-card')).toHaveCount(9);       // check what you need instead
  // #endregion
});
