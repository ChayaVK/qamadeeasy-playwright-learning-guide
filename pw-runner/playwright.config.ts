import { defineConfig, devices } from '@playwright/test';
import type { ShopOptions } from './fixtures/shop';

// #region config
export default defineConfig<ShopOptions>({
  // #region where
  testDir: './tests',                 // where the test files are
  outputDir: './test-results',        // where screenshots, videos and traces go
  // #endregion

  // #region time
  timeout: 30_000,                    // one test may take up to 30 seconds
  expect: { timeout: 5_000 },         // each expect retries for up to 5 seconds
  // #endregion

  // #region runs
  fullyParallel: true,                // tests in the same file may run at the same time
  forbidOnly: !!process.env.CI,       // on CI, fail if someone left test.only in the code
  retries: process.env.CI ? 2 : 0,    // retry failed tests twice on CI, never locally
  workers: process.env.CI ? 2 : undefined,   // undefined = half your CPU cores
  // #endregion

  // #region reporter
  reporter: [
    ['list'],                                   // one line per test in the terminal
    ['html', { open: 'never' }],                // the HTML report in playwright-report/
  ],
  // #endregion

  // #region use
  use: {
    baseURL: 'http://localhost:3000',
    testIdAttribute: 'data-testid',   // what getByTestId looks for (this is the default)
    actionTimeout: 10_000,            // one click or fill may wait up to 10 seconds
    navigationTimeout: 15_000,        // one goto may wait up to 15 seconds
    trace: 'on-first-retry',          // record a trace when a test is retried
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  // #endregion

  // #region webserver
  webServer: {
    command: 'npm start',                         // how to start the shop
    cwd: '../qamadeeasy-shop',                    // the shop's folder, next to this project
    url: 'http://localhost:3000/api/health',      // wait until this answers
    reuseExistingServer: !process.env.CI,         // use the shop if it's already running
    stdout: 'pipe',                               // show the shop's messages in the terminal
    timeout: 60_000,
  },
  // #endregion

  // #region projects
  projects: [
    { name: 'setup', testMatch: /global\.setup\.ts/ },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], shopper: { email: 'aarav.sharma@example.com', password: 'Customer@123', firstName: 'Aarav' } },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], shopper: { email: 'diya.menon@example.com', password: 'Customer@123', firstName: 'Diya' } },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], shopper: { email: 'kabir.bose@example.com', password: 'Customer@123', firstName: 'Kabir' } },
      dependencies: ['setup'],
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'], shopper: { email: 'meera.nair@example.com', password: 'Customer@123', firstName: 'Meera' } },
      dependencies: ['setup'],
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 15'], shopper: { email: 'arjun.das@example.com', password: 'Customer@123', firstName: 'Arjun' } },
      dependencies: ['setup'],
    },
  ],
  // #endregion
});
// #endregion
