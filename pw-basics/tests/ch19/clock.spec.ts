import { test, expect } from '@playwright/test';

test('a 10-minute sale, checked in seconds', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-25T10:00:00') });   // take control of time
  await page.goto('/playground/clock');
  await expect(page.getByTestId('today')).toHaveText('Friday, 25 December 2026');

  await page.clock.runFor('09:00');                          // 9 minutes pass, instantly
  await expect(page.getByTestId('countdown')).toHaveText('01:00');
  await page.clock.runFor('01:00');                          // and 1 more
  await expect(page.getByTestId('sale-state')).toHaveText('Sale has ended');
});

test('the 5-minute session warning', async ({ page }) => {
  await page.clock.install();
  await page.goto('/playground/clock');
  await expect(page.getByTestId('timeout-warning')).toBeHidden();
  await page.clock.runFor('05:00');                          // 5 minutes pass, instantly
  await expect(page.getByTestId('timeout-warning')).toBeVisible();
});
