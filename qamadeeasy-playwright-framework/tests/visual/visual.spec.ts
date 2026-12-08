import { test, expect } from '@playwright/test';

// #region visual
test('the plans look right', { tag: '@visual' }, async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-01T10:00:00')); // the same time on every run
  await page.goto('/playground/visual');
  await expect(page.locator('#vis')).toHaveScreenshot('plans.png', {
    mask: [page.getByTestId('clock-text')], // and cover it anyway: it's not what we're testing
    animations: 'disabled',
  });
});

test('the home page header', { tag: '@visual' }, async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('header')).toHaveScreenshot('header.png', { maxDiffPixels: 100 });
});
// #endregion

// #region bug
test('the plans with a visual bug (fails on purpose)', { tag: '@visual' }, async ({ page }) => {
  test.skip(!process.env.VISUAL_DEMO, 'Set VISUAL_DEMO=1 to see a visual failure');
  await page.clock.setFixedTime(new Date('2026-12-01T10:00:00'));
  await page.goto('/playground/visual?bug=1');
  await expect(page.locator('#vis')).toHaveScreenshot('plans.png', {
    mask: [page.getByTestId('clock-text')],
    animations: 'disabled',
  });
});
// #endregion
