import { test, expect } from '@playwright/test';

// #region drop
test('drop a file onto a drop area', async ({ page }) => {
  await page.goto('/playground/upload');
  await page.getByTestId('drop-area').drop({
    files: { name: 'dropped.txt', mimeType: 'text/plain', buffer: Buffer.from('dropped!') },
  });
  await expect(page.getByTestId('uploaded-file')).toHaveText('dropped.txt (8 bytes)');
});
// #endregion
