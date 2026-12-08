import { test as setup, expect } from '@playwright/test';
import fs from 'fs';
import { config } from '../../config/env';

// #region setup
// fullyParallel would run these at the same time; the reset must finish before the login
setup.describe.configure({ mode: 'serial' });

setup('reset the shop', async ({ request }) => {
  await expect(await request.post('/api/reset')).toBeOK();
});

setup('log in as the admin and save the session', async ({ request }) => {
  const login = await request.post('/api/auth/login', { data: config.admin });
  await expect(login).toBeOK();
  await request.storageState({ path: '.auth/admin.json' });
});

setup('clear old results', async () => {
  fs.rmSync('results', { recursive: true, force: true });
});
// #endregion
