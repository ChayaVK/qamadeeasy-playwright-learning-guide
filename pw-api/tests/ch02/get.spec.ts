import { test, expect } from '@playwright/test';

// #region first
test('GET one product', async ({ request }) => {
  const response = await request.get('/api/products/1');

  console.log('Status:', response.status(), response.statusText());
  console.log('Content-Type:', response.headers()['content-type']);
  const body = await response.json();
  console.log('Body:', { id: body.id, name: body.name, price: body.price });

  expect(response.status()).toBe(200);
  expect(body.name).toBe('Nova X1 Phone');
});
// #endregion

// #region ok
test('toBeOK and ok()', async ({ request }) => {
  const response = await request.get('/api/health');
  await expect(response).toBeOK();               // any status from 200 to 299
  console.log('ok():', response.ok(), '| text():', await response.text());
});
// #endregion

// #region params
test('GET with query parameters', async ({ request }) => {
  const response = await request.get('/api/products', {
    params: { category: 'Audio', sort: 'price-asc', limit: 3 },
  });
  await expect(response).toBeOK();
  const body = await response.json();
  console.log('URL sent:', response.url());
  console.log('Page 1 of', body.pages, '| total', body.total);
  for (const p of body.items) console.log(' ', p.name.padEnd(18), p.price);
});
// #endregion
