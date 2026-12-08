import { test, expect } from '@playwright/test';

// #region clip
test('copy and paste', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/playground/keyboard');
  const box = page.getByLabel('Type here');
  await box.fill('QA10');
  await box.press('ControlOrMeta+A');
  await box.press('ControlOrMeta+C');                        // copy
  await page.getByLabel('First').press('ControlOrMeta+V');   // paste into another box
  await expect(page.getByLabel('First')).toHaveValue('QA10');
  console.log('Clipboard holds:', await page.evaluate(() => navigator.clipboard.readText()));
});
// #endregion
