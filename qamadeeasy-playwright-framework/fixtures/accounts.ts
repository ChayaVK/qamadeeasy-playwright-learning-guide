import { test as base, request } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { config } from '../config/env';
import { CUSTOMER_POOL } from '../config/accounts';
import { ApiClient } from '../api/ApiClient';

// #region types
type AccountFixtures = {
  customerApi: ApiClient; // the API, logged in as this worker's customer
};
type AccountWorkerFixtures = {
  account: { email: string; password: string };
  workerStorageState: string; // a saved login for this worker's customer
};
// #endregion

// #region worker
export const test = base.extend<AccountFixtures, AccountWorkerFixtures>({
  account: [
    async ({}, use, workerInfo) => {
      const email = CUSTOMER_POOL[workerInfo.parallelIndex % CUSTOMER_POOL.length];
      await use({ email, password: config.customerPassword });
    },
    { scope: 'worker' },
  ],

  workerStorageState: [
    async ({ account }, use, workerInfo) => {
      const file = path.resolve(`.auth/worker-${workerInfo.parallelIndex}.json`);
      const api = await request.newContext({ baseURL: config.baseURL });
      const login = await api.post('/api/auth/login', { data: account });
      if (!login.ok()) throw new Error(`Login failed for ${account.email}: ${login.status()}`);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      await api.storageState({ path: file }); // the session cookie, saved
      await api.dispose();
      await use(file);
    },
    { scope: 'worker' },
  ],

  storageState: async ({ workerStorageState }, use) => use(workerStorageState), // every page starts logged in

  customerApi: async ({ page, account }, use) => {
    const api = await new ApiClient(page.request).login(account.email, account.password);
    await use(api);
  },
});
// #endregion
