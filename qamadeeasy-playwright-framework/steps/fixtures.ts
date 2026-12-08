import { mergeTests } from '@playwright/test';
import { test as bddTest, createBdd } from 'playwright-bdd';
import { test as frameworkTest } from '../fixtures';
import { ApiClient } from '../api/ApiClient';
import { config } from '../config/env';

// #region ctx
/** Values one step remembers for a later step of the same scenario */
export type ScenarioContext = {
  orderId?: number;
  createdProductId?: number;
};
// #endregion

// #region test
export const test = mergeTests(bddTest, frameworkTest).extend<{ ctx: ScenarioContext; adminApi: ApiClient }>({
  // a fresh, empty notebook for every scenario
  ctx: async ({}, use) => use({}),

  // scenarios tagged @logged-out start without the worker's saved login
  storageState: async ({ $tags, workerStorageState }, use) => {
    await use($tags.includes('@logged-out') ? { cookies: [], origins: [] } : workerStorageState);
  },

  // the API, logged in as the admin (for setting up products)
  adminApi: async ({ playwright }, use) => {
    const request = await playwright.request.newContext({ baseURL: config.baseURL });
    await use(await new ApiClient(request).login(config.admin.email, config.admin.password));
    await request.dispose();
  },
});
// #endregion

// #region bdd
export const { Given, When, Then, Before, After } = createBdd(test);
// #endregion
