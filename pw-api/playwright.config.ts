import { defineConfig } from '@playwright/test';

// #region config
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:3000',        // used by request, as well as page
    extraHTTPHeaders: { Accept: 'application/json' },
  },
  webServer: {
    command: 'npm start',
    cwd: '../qamadeeasy-shop',
    url: 'http://localhost:3000/api/health',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'setup', testMatch: /global\.setup\.ts/ },  // reset the shop's data first
    { name: 'api', dependencies: ['setup'] },
  ],
});
// #endregion
