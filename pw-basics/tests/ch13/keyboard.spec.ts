import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/keyboard');
});

test('single keys and typing', async ({ page }) => {
  // #region keys
  const box = page.getByLabel('Type here');
  await box.pressSequentially('Playwright');
  await expect(page.getByTestId('char-count')).toHaveText('10');
  await box.press('Backspace');
  await expect(page.getByTestId('last-key')).toHaveText('Backspace');
  await box.press('ControlOrMeta+A');        // select everything (Ctrl+A, or Cmd+A on a Mac)
  await box.press('Delete');
  await expect(page.getByTestId('char-count')).toHaveText('0');
  // #endregion
});

test('shortcuts on the whole page', async ({ page }) => {
  // #region shortcuts
  await page.keyboard.press('Control+K');
  await expect(page.getByTestId('shortcut')).toHaveText('Search opened');
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('shortcut')).toHaveText('Closed');
  // #endregion
});

test('tab order', async ({ page }) => {
  // #region tab
  await page.getByLabel('First').focus();
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Second')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('focused-field')).toHaveText('Third');
  await page.keyboard.press('Shift+Tab');               // backwards
  await expect(page.getByLabel('Second')).toBeFocused();
  // #endregion
});

test('the keyboard object, step by step', async ({ page }) => {
  // #region low
  await page.getByLabel('Type here').focus();
  await page.keyboard.type('qa');                       // types into whatever has focus
  await page.keyboard.down('Shift');                    // hold Shift…
  await page.keyboard.press('KeyM');                    // …press m → "M"
  await page.keyboard.up('Shift');                      // …let go
  console.log('Box now holds:', await page.getByLabel('Type here').inputValue());
  // #endregion
});
