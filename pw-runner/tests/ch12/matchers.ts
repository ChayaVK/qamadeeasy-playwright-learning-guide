import { expect as base, Locator } from '@playwright/test';

// #region extend
export const expect = base.extend({
  async toShowRupees(locator: Locator, expected: number) {
    const text = (await locator.textContent()) ?? '';
    const actual = Number(text.replace(/[^0-9]/g, ''));
    const pass = actual === expected;
    return {
      pass,
      name: 'toShowRupees',
      message: () => `expected ${locator} to show ₹${expected}, but it shows "${text}"`,
    };
  },
});
// #endregion
