import { test, expect } from '@playwright/test';

// #region hooks
test.describe('locators page', () => {
  test.beforeAll(async () => {
    console.log('beforeAll  – once, before the first test in this group');
  });

  test.beforeEach(async ({ page }) => {
    console.log('beforeEach – before every test');
    await page.goto('/playground/locators');
  });

  test.afterEach(async ({}, testInfo) => {
    console.log(`afterEach  – after "${testInfo.title}": ${testInfo.status}`);
  });

  test.afterAll(async () => {
    console.log('afterAll   – once, after the last test in this group');
  });

  test('first test', async ({ page }) => {
    console.log('  test 1 runs');
    await expect(page.getByTestId('plan')).toHaveCount(3);
  });

  test('second test', async ({ page }) => {
    console.log('  test 2 runs');
    await expect(page.getByTestId('chosen-plan')).toHaveText('none');
  });
});
// #endregion
