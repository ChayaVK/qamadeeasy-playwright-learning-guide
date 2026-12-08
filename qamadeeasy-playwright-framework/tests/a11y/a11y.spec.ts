import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// #region axe
test('the login page has no accessibility problems', { tag: '@a11y' }, async ({ page }, testInfo) => {
  await page.goto('/login');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa']) // the WCAG 2 A and AA rules
    .analyze();
  await testInfo.attach('axe results', {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });
  expect(results.violations).toEqual([]);
});
// #endregion

// #region found
test('the accessibility playground page: what axe finds', { tag: '@a11y' }, async ({ page }) => {
  await page.goto('/playground/accessibility');
  const results = await new AxeBuilder({ page }).include('#a11y-area').analyze();
  for (const v of results.violations) {
    console.log(`${v.impact?.padEnd(8)} ${v.id.padEnd(16)} ${v.help} (${v.nodes.length})`);
  }
  expect(results.violations.map((v) => v.id)).toEqual(
    expect.arrayContaining(['image-alt', 'link-name', 'color-contrast']),
  );
});

test('the fixed version passes', { tag: '@a11y' }, async ({ page }) => {
  await page.goto('/playground/accessibility?fixed=1');
  const results = await new AxeBuilder({ page }).include('#a11y-area').analyze();
  expect(results.violations).toEqual([]);
});
// #endregion

// #region aria
test('the login form keeps its structure', { tag: '@a11y' }, async ({ page }) => {
  await page.goto('/login');
  await expect(page.locator('#login-form')).toMatchAriaSnapshot(`
    - text: Email
    - textbox "Email"
    - text: Password
    - textbox "Password"
    - button "Show"
    - button "Log in"
  `);
});
// #endregion
