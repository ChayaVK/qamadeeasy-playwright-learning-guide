import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/dialogs');
});

test('alert: dismissed for you', async ({ page }) => {
  // #region default
  await page.getByRole('button', { name: 'Show alert' }).click();
  await expect(page.getByTestId('dialog-result')).toHaveText('Alert closed');
  // #endregion
});

test('alert: read its message', async ({ page }) => {
  // #region alert
  page.once('dialog', async (dialog) => {
    console.log('Type:', dialog.type(), '| Message:', dialog.message());
    await dialog.accept();                       // click OK
  });
  await page.getByRole('button', { name: 'Show alert' }).click();
  await expect(page.getByTestId('dialog-result')).toHaveText('Alert closed');
  // #endregion
});

test('confirm: OK and Cancel', async ({ page }) => {
  // #region confirm
  page.once('dialog', (dialog) => dialog.accept());     // OK
  await page.getByRole('button', { name: 'Show confirm' }).click();
  await expect(page.getByTestId('dialog-result')).toHaveText('You clicked OK');

  page.once('dialog', (dialog) => dialog.dismiss());    // Cancel
  await page.getByRole('button', { name: 'Show confirm' }).click();
  await expect(page.getByTestId('dialog-result')).toHaveText('You clicked Cancel');
  // #endregion
});

test('prompt: type an answer', async ({ page }) => {
  // #region prompt
  page.once('dialog', async (dialog) => {
    console.log('Default value:', dialog.defaultValue());
    await dialog.accept('Asha');                  // type "Asha", then OK
  });
  await page.getByRole('button', { name: 'Show prompt' }).click();
  await expect(page.getByTestId('dialog-result')).toHaveText('Hello, Asha!');
  // #endregion
});

test('a modal made by the page', async ({ page }) => {
  // #region modal
  await page.getByRole('button', { name: 'Open page modal' }).click();
  const modal = page.getByRole('dialog', { name: 'Subscribe to offers?' });
  await expect(modal).toBeVisible();
  await modal.getByRole('button', { name: 'Yes, subscribe' }).click();
  await expect(modal).toBeHidden();
  await expect(page.getByTestId('dialog-result')).toHaveText('Subscribed from the modal');
  // #endregion
});
