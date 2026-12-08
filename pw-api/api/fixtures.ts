import { test as base, expect } from '@playwright/test';
import { ApiClient } from './ApiClient';
import type { Product } from './types';

// #region fixtures
type ApiFixtures = {
  adminApi: ApiClient;
  tempProduct: Product;                      // a product made for one test, deleted afterwards
};

export const test = base.extend<ApiFixtures>({
  adminApi: async ({ request }, use) => {
    const api = new ApiClient(request);
    await api.login('admin@qamadeeasy.shop', 'Admin@123');
    await use(api);
  },

  tempProduct: async ({ adminApi }, use, testInfo) => {
    const unique = `${Date.now()}-${testInfo.workerIndex}`;   // never the same name twice
    const product = await adminApi.createProduct({
      name: `Test Speaker ${unique}`, brand: 'Zen', category: 'Audio', price: 999, stock: 5,
    });
    await use(product);
    await adminApi.deleteProduct(product.id);                 // clean up, even if the test failed
  },
});

export { expect };
// #endregion
