import { defineConfig, devices } from '@playwright/test';
import { config } from './config/env';

// #region config
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 4, // never more than the 8 customers in the pool
  timeout: 30_000,
  expect: { timeout: 5_000 },

  // #region reporters
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'results/junit.xml' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  // #endregion

  use: {
    baseURL: config.baseURL,
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  webServer:
    config.envName === 'local'
      ? {
          command: 'npm start',
          cwd: '../qamadeeasy-shop',
          url: `${config.baseURL}/api/health`,
          reuseExistingServer: !process.env.CI,
        }
      : undefined,

  // #region projects
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      testDir: './tests/ui',
      use: { ...devices['Desktop Firefox'] },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      testDir: './tests/ui',
      use: { ...devices['Desktop Safari'] },
      dependencies: ['setup'],
    },
    { name: 'api', testDir: './tests/api', dependencies: ['setup'] },
    { name: 'data', testDir: './tests/data', use: { ...devices['Desktop Chrome'] }, dependencies: ['setup'] },
    {
      name: 'visual',
      testDir: './tests/visual',
      use: { ...devices['Desktop Chrome'] },
    },
    { name: 'a11y', testDir: './tests/a11y', use: { ...devices['Desktop Chrome'] } },
  ],
  // #endregion
});
// #endregion
