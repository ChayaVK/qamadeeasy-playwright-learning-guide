import { test, expect } from '@playwright/test';

// #region time
test('the product list answers within 500 ms', async ({ request }) => {
  const start = Date.now();
  const response = await request.get('/api/products');
  const ms = Date.now() - start;
  console.log(`GET /api/products took ${ms} ms`);
  await expect(response).toBeOK();
  expect(ms).toBeLessThan(500);
});
// #endregion

// #region headers
test('response headers', async ({ request }) => {
  const response = await request.get('/api/products/1');
  const headers = response.headers();
  expect(headers['content-type']).toContain('application/json');
  expect(headers['cache-control']).toBe('no-store');
  console.log('Response headers:', Object.keys(headers).join(', '));
});
// #endregion

// #region paging
test('paging adds up: every phone exactly once', async ({ request }) => {
  const first = await (await request.get('/api/products', { params: { category: 'Phones', limit: 3 } })).json();
  const ids: number[] = [];
  for (let p = 1; p <= first.pages; p++) {
    const page = await (await request.get('/api/products', { params: { category: 'Phones', limit: 3, page: p } })).json();
    ids.push(...page.items.map((x: { id: number }) => x.id));
  }
  console.log(`${first.pages} pages of 3 → ${ids.length} phones, ${new Set(ids).size} different`);
  expect(ids).toHaveLength(first.total);
  expect(new Set(ids).size).toBe(first.total);        // no product missing or repeated
});
// #endregion
