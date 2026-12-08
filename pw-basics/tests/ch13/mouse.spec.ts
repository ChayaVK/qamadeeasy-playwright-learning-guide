import { test, expect } from '@playwright/test';

test('hover', async ({ page }) => {
  // #region hover
  await page.goto('/playground/hover');
  await page.getByRole('button', { name: 'Categories' }).hover();
  await expect(page.getByTestId('hover-menu')).toBeVisible();          // the menu opened
  await page.getByTestId('hover-menu').getByRole('link', { name: 'Audio' }).click();
  await expect(page).toHaveURL(/category=Audio/);
  // #endregion
});

test('tooltip on hover', async ({ page }) => {
  // #region tooltip
  await page.goto('/playground/hover');
  await page.getByText('₹999').hover();
  await expect(page.getByRole('tooltip')).toHaveText('Coupon discounts are taken off first');
  // #endregion
});

test('double click, right click and click at a position', async ({ page }) => {
  await page.goto('/playground/mouse');
  // #region dbl
  await page.getByRole('button', { name: 'Double click to edit' }).dblclick();
  await expect(page.getByTestId('dbl-result')).toHaveText('Edit mode on');
  // #endregion
  // #region right
  await page.getByTestId('context-area').click({ button: 'right' });
  await page.getByRole('menuitem', { name: 'Rename' }).click();
  await expect(page.getByTestId('context-choice')).toHaveText('Rename');
  // #endregion
  // #region position
  await page.getByLabel('Click pad').click({ position: { x: 50, y: 40 } });   // from the top-left corner
  console.log('Clicked at:', await page.getByTestId('click-position').textContent());
  // #endregion
  // #region far
  await page.getByRole('button', { name: 'I was below the fold' }).click();   // scrolls for you
  await expect(page.getByTestId('far-result')).toHaveText('clicked');
  // #endregion
});

test('drag and drop', async ({ page }) => {
  // #region drag
  await page.goto('/playground/drag-drop');
  await page.getByText('Test the cart').dragTo(page.getByTestId('column-done'));
  await expect(page.getByTestId('last-move')).toHaveText('Test the cart → Done');
  await expect(page.getByTestId('column-done')).toContainText('Test the cart');
  // #endregion
});

test('reorder a list by dragging', async ({ page }) => {
  // #region reorder
  await page.goto('/playground/drag-drop');
  const items = page.getByTestId('sort-list').getByRole('listitem');
  await items.filter({ hasText: 'API tests' }).dragTo(items.filter({ hasText: 'Smoke tests' }));
  console.log('New order:', await items.allTextContents());
  // #endregion
});
