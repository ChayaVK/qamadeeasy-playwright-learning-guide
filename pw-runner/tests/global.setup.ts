// #region setup
import { test as setup, expect } from '@playwright/test';

setup('reset the shop to its starting data', async ({ request }) => {
  const response = await request.post('/api/reset');
  expect(response.ok()).toBeTruthy();
  console.log('Shop data reset before the tests');
});
// #endregion
