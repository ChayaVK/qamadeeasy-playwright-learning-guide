import { mergeTests, expect as baseExpect, Locator } from '@playwright/test';
import { test as pageTest } from './pages';
import { test as accountTest } from './accounts';
import { attachLog } from '../utils/logger';
import { rupees } from '../utils/money';

// #region merge
export const test = mergeTests(pageTest, accountTest).extend<{ logAttacher: void }>({
  logAttacher: [
    async ({}, use) => {
      await use();
      await attachLog(); // after every test, attach its log lines to the report
    },
    { auto: true },
  ],
});
// #endregion

// #region expect
export const expect = baseExpect.extend({
  async toShowRupees(locator: Locator, expected: number, options?: { timeout?: number }) {
    let actual = -1;
    let pass: boolean;
    try {
      await baseExpect(async () => {
        // retry like a web-first check
        actual = rupees(await locator.textContent());
        baseExpect(actual).toBe(expected);
      }).toPass({ timeout: options?.timeout ?? 5000 });
      pass = true;
    } catch {
      pass = false;
    }
    return {
      pass,
      name: 'toShowRupees',
      message: () => `expected ${locator} to show ₹${expected}, but it showed ₹${actual}`,
    };
  },
});
// #endregion
