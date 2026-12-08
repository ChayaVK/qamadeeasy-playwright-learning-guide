import { test, expect } from '@playwright/test';

test('toast messages that disappear', async ({ page }) => {
  // #region toast
  await page.goto('/playground/toasts');
  await page.getByRole('button', { name: 'Save settings' }).click();
  const toast = page.getByTestId('toast');
  await expect(toast).toHaveText('Settings saved');   // check it while it's there
  await expect(toast).toBeHidden();                   // then wait until it goes (3 seconds)

  await page.getByRole('button', { name: /Save slowly/ }).click();
  await expect(toast).toHaveText('Saved after a short wait');
  // #endregion
});

test('a button that slides in before it settles', async ({ page }) => {
  // #region moving
  await page.goto('/playground/flaky');
  await page.getByRole('button', { name: 'Buy now' }).click();   // waits until it stops moving
  await expect(page.getByTestId('mover-result')).toHaveText('clicked');
  // #endregion
});

test('content with a random delay of 0 to 4 seconds', async ({ page }) => {
  // #region random
  await page.goto('/playground/flaky');
  await page.getByRole('button', { name: 'Load the price' }).click();
  await expect(page.getByTestId('random-price')).toContainText('₹24,999');
  console.log(await page.getByTestId('random-price').textContent());
  // #endregion
});
