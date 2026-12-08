// #region eslint
import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default defineConfig(
  {
    ignores: [
      'node_modules',
      'playwright-report',
      'test-results',
      'allure-report',
      'allure-results',
      'results',
      '.features-gen', // Part 7: tests generated from feature files
      'cucumber-report', // Part 7: Cucumber reports
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: { projectService: true }, // lets rules use TypeScript's type information
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error', // a Promise without await: always an error
      '@typescript-eslint/no-explicit-any': 'warn',
      'no-empty-pattern': 'off', // Playwright fixtures use async ({}, use) => …
    },
  },
  {
    files: ['tests/**/*.ts'],
    ...playwright.configs['flat/recommended'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-focused-test': 'error', // no test.only left behind
      'playwright/no-wait-for-timeout': 'error', // no fixed sleeps
      'playwright/expect-expect': 'off', // page-object methods do some of the checking
    },
  },
);
// #endregion
