import { test, expect } from '@playwright/test';

test('freeze and move the clock', async ({ page }) => {
  // #region clock
  await page.clock.install({ time: new Date('2026-12-31T23:58:00') });
  await page.goto('/playground/clock');
  await expect(page.getByTestId('today')).toHaveText('Thursday, 31 December 2026');
  await page.clock.setSystemTime(new Date('2027-01-01T09:00:00'));   // change the date…
  await page.reload();                                                // …the page reads it again
  await expect(page.getByTestId('today')).toHaveText('Friday, 1 January 2027');
  await page.clock.fastForward('02:00');                              // skip ahead 2 minutes
  await expect(page.getByTestId('countdown')).not.toHaveText('10:00');
  // #endregion
});

test.describe('touch screens', () => {
  // #region tap
  test.use({ hasTouch: true });
  test('tap instead of click', async ({ page }) => {
    await page.goto('/playground/mouse');
    await page.getByRole('button', { name: 'I was below the fold' }).tap();
    await expect(page.getByTestId('far-result')).toHaveText('clicked');
  });
  // #endregion
});
