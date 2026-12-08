import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/dynamic');
});

test('appears after 3 seconds', async ({ page }) => {
  await page.getByRole('button', { name: 'Load the report' }).click();
  await expect(page.getByRole('progressbar', { name: 'Loading report' })).toBeVisible();
  await expect(page.getByTestId('report')).toHaveText('Report ready: 42 tests passed, 0 failed');
});

test('enabled after a delay', async ({ page }) => {
  const next = page.getByRole('button', { name: 'Continue' });
  await expect(next).toBeDisabled();
  await next.click();                          // waits until it's enabled (about 4 seconds)
  await expect(page.getByTestId('toast')).toHaveText('Continued');
});

test('text that changes', async ({ page }) => {
  await page.getByRole('button', { name: 'Track order' }).click();
  await expect(page.getByTestId('order-status')).toHaveText('Delivered');   // after 4 changes
});

test('element that goes away', async ({ page }) => {
  await page.getByRole('button', { name: 'Close banner' }).click();
  await expect(page.getByTestId('promo-banner')).toBeHidden();   // gone after 2 seconds
});

test('count that grows', async ({ page }) => {
  await page.getByRole('button', { name: /Add 5 items/ }).click();
  await expect(page.getByTestId('item-list').getByRole('listitem')).toHaveCount(5);
});

test('waitFor: wait without checking', async ({ page }) => {
  await page.getByRole('button', { name: 'Load the report' }).click();
  await page.getByTestId('report').waitFor();                   // default: until visible
  await page.getByRole('progressbar').waitFor({ state: 'detached' });
  console.log(await page.getByTestId('report').textContent());
});

test('the trap: reading too early', async ({ page }) => {
  await page.getByRole('button', { name: 'Track order' }).click();
  const now = await page.getByTestId('order-status').textContent();   // reads ONCE, right now
  console.log('Read immediately:', now);
  // expect(now).toBe('Delivered')   ← would fail: it was read too early
  await expect(page.getByTestId('order-status')).toHaveText('Delivered');  // retries: passes
});

test('waitForTimeout: the sleep to avoid', async ({ page }) => {
  await page.getByRole('button', { name: 'Load the report' }).click();
  await page.waitForTimeout(5000);   // always waits 5 seconds, even when 3 would do
  await expect(page.getByTestId('report')).toBeVisible();
});
