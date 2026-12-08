import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/frames');
});

test('fill a form inside an iframe', async ({ page }) => {
  const newsletter = page.frameLocator('iframe[title="Newsletter signup"]');
  await newsletter.getByLabel('Email').fill('asha@example.com');
  await newsletter.getByRole('button', { name: 'Subscribe' }).click();
  await expect(newsletter.getByTestId('newsletter-message')).toHaveText('Subscribed: asha@example.com');
});

test('the main page still works without switching back', async ({ page }) => {
  await page.frameLocator('iframe[name="newsletter"]').getByLabel('Email').fill('x@example.com');
  await expect(page.getByRole('heading', { name: 'Frames', level: 1 })).toBeVisible();  // main page
});

test('a frame inside a frame', async ({ page }) => {
  const outer = page.frameLocator('iframe[title="Outer frame"]');
  await expect(outer.getByTestId('outer-text')).toHaveText('This text is in the outer frame.');

  const inner = outer.frameLocator('iframe[title="Inner frame"]');
  await inner.getByRole('button', { name: 'Click me' }).click();
  await expect(inner.getByTestId('inner-result')).toHaveText('Clicked inside the inner frame');
});

test('contentFrame: from the iframe element to its page', async ({ page }) => {
  const frameElement = page.getByTitle('Newsletter signup');      // the <iframe> tag itself
  await expect(frameElement).toBeVisible();
  const inside = frameElement.contentFrame();                       // the page inside it
  await inside.getByLabel('Email').fill('ravi@example.com');
  await inside.getByRole('button', { name: 'Subscribe' }).click();
  await expect(inside.getByTestId('newsletter-message')).toContainText('ravi@example.com');
  console.log('Frames on the page:', page.frames().length);
});
