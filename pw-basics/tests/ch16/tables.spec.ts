import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/tables');
});

test('read the table', async ({ page }) => {
  // #region read
  const table = page.getByRole('table', { name: 'Test results' });
  const rows = table.locator('tbody tr');
  console.log('Rows on this page:', await rows.count());
  console.log('Headers:', await table.locator('thead th').allTextContents());
  console.log('First row:', await rows.first().locator('td').allInnerTexts());
  console.log('Row 2, column 3:', await rows.nth(1).locator('td').nth(2).innerText());
  // #endregion
});

test('find a row by its text, check a cell in it', async ({ page }) => {
  // #region row
  const meera = page.getByRole('row', { name: /Meera/ });
  await expect(meera.getByRole('cell').nth(3)).toHaveText('30');        // Passed column
  await expect(meera).toContainText('Failed');                          // Status
  await meera.getByRole('checkbox').check();                            // select that row
  await expect(page.getByRole('button', { name: 'Delete selected' })).toBeEnabled();
  // #endregion
});

test('sort by a column', async ({ page }) => {
  // #region sort
  await page.getByRole('button', { name: 'Passed' }).click();
  const passed = page.locator('tbody tr td:nth-child(4)');
  const values = (await passed.allInnerTexts()).map(Number);
  console.log('Passed column after sorting:', values);
  expect(values).toEqual([...values].sort((a, b) => a - b));            // smallest first
  // #endregion
});

test('filter, then page through every row', async ({ page }) => {
  // #region pages
  const names: string[] = [];
  const next = page.getByRole('button', { name: 'Next' });
  while (true) {
    names.push(...await page.locator('tbody tr td:nth-child(2)').allInnerTexts());
    if (await next.isDisabled()) break;                                 // last page
    await next.click();
  }
  console.log(names.length, 'testers:', names.join(', '));
  await page.getByPlaceholder('Type a name').fill('sh');                   // Asha and Isha
  await expect(page.getByTestId('table-info')).toHaveText('Page 1 of 1 · 2 rows');
  // #endregion
});
