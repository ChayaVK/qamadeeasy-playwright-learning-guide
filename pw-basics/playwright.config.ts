import { defineConfig, devices } from '@playwright/test';

// #region config
export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3000',   // the QAMadeEasy Shop on your laptop
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
// #endregion
