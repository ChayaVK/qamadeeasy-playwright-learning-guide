// #region config
import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig, cucumberReporter } from 'playwright-bdd';
import baseConfig from './playwright.config';

// Reads the feature files and step definitions, and tells Playwright where the generated tests go
const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: 'steps/**/*.ts',
});

export default defineConfig({
  ...baseConfig, // timeouts, retries, use, webServer: everything from the framework's config

  // #region reporters
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'results/bdd-junit.xml' }],
    cucumberReporter('html', { outputFile: 'cucumber-report/index.html' }),
    cucumberReporter('json', { outputFile: 'cucumber-report/report.json' }),
  ],
  // #endregion

  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    { name: 'bdd', testDir, use: { ...devices['Desktop Chrome'] }, dependencies: ['setup'] },
  ],
});
// #endregion
