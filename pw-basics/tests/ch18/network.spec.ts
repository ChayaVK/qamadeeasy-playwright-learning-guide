import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/network');
});

test('listen to requests and responses', async ({ page }) => {
  page.on('request', (req) => {
    if (req.url().includes('/api/')) console.log('→', req.method(), req.url());
  });
  page.on('response', (res) => {
    if (res.url().includes('/api/')) console.log('←', res.status(), res.url());
  });
  await page.getByRole('button', { name: 'Load products' }).click();
  await expect(page.getByTestId('network-result')).toHaveText('Loaded 5 of 30 products');
});

test('wait for one response and check it', async ({ page }) => {
  const responsePromise = page.waitForResponse('**/api/products?limit=5');
  await page.getByRole('button', { name: 'Load products' }).click();
  const response = await responsePromise;

  expect(response.status()).toBe(200);
  const body = await response.json();
  console.log('API sent', body.items.length, 'items; first is', body.items[0].name);
  await expect(page.getByTestId('net-item').first()).toContainText(body.items[0].name);
});

test('mock: answer the request yourself', async ({ page }) => {
  await page.route('**/api/products?limit=5', (route) =>
    route.fulfill({
      json: { items: [{ name: 'Test Phone', price: 100 }], total: 1, page: 1, pages: 1 },
    }),
  );
  await page.getByRole('button', { name: 'Load products' }).click();
  await expect(page.getByTestId('network-result')).toHaveText('Loaded 1 of 1 products');
  await expect(page.getByTestId('net-item')).toHaveText('Test Phone · ₹100');
});

test('mock an error the server rarely gives', async ({ page }) => {
  await page.route('**/api/products?limit=5', (route) =>
    route.fulfill({ status: 503, json: { message: 'Service unavailable' } }),
  );
  await page.getByRole('button', { name: 'Load products' }).click();
  await expect(page.getByTestId('network-result')).toHaveText('Error 503');
});

test('change a response on its way to the page', async ({ page }) => {
  await page.route('**/api/products?limit=5', async (route) => {
    const response = await route.fetch();               // ask the server as normal
    const json = await response.json();
    json.items[0].name = 'CHANGED BY THE TEST';          // edit one field
    await route.fulfill({ response, json });            // pass it on
  });
  await page.getByRole('button', { name: 'Load products' }).click();
  await expect(page.getByTestId('net-item').first()).toContainText('CHANGED BY THE TEST');
  await expect(page.getByTestId('net-item')).toHaveCount(5);
});

test('block requests: no images', async ({ page }) => {
  await page.route('**/*.{png,jpg,svg}', (route) => route.abort());
  await page.goto('/products');
  const firstImage = page.getByTestId('product-card').first().getByRole('img');
  const loaded = await firstImage.evaluate((img: HTMLImageElement) => img.naturalWidth > 0);
  console.log('First product image loaded?', loaded);
});

test('console messages and page errors', async ({ page }) => {
  const messages: string[] = [];
  const errors: string[] = [];
  page.on('console', (msg) => messages.push(`${msg.type()}: ${msg.text()}`));
  page.on('pageerror', (err) => errors.push(err.message));

  await page.getByRole('button', { name: 'Write to the console' }).click();
  await page.getByRole('button', { name: 'Throw a JavaScript error' }).click();
  await expect.poll(() => errors.length).toBe(1);           // wait for the error to arrive
  console.log('Console:', messages);
  console.log('Errors:', errors);
});
