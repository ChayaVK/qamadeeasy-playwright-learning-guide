import { test, expect } from '@playwright/test';

test('checking a JSON body', async ({ request }) => {
  const body = await (await request.get('/api/products/1')).json();

  // #region exact
  expect(body.id).toBe(1);
  expect(body.specs).toEqual({ Display: '6.5 inch', Storage: '128 GB', Camera: '50 MP', Battery: '5000 mAh' });
  // #endregion

  // #region partial
  expect(body).toMatchObject({ name: 'Nova X1 Phone', category: 'Phones', price: 24999 });
  expect(body).toHaveProperty('specs.Camera', '50 MP');
  expect(body).toHaveProperty('createdAt');
  // #endregion

  // #region any
  expect(body).toEqual(expect.objectContaining({
    id: expect.any(Number),
    name: expect.any(String),
    createdAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/),
    rating: expect.any(Number),
  }));
  expect(body.rating).toBeCloseTo(4.4, 1);
  expect(body.price).toBeLessThanOrEqual(body.mrp);
  // #endregion
});

test('checking a list', async ({ request }) => {
  // #region list
  const body = await (await request.get('/api/products', { params: { category: 'Audio', limit: 50 } })).json();
  const names: string[] = body.items.map((p: { name: string }) => p.name);
  expect(body.items).toHaveLength(body.total);
  expect(names).toContain('Pulse Buds Pro');
  expect(names).toEqual(expect.arrayContaining(['Pulse Buds Pro', 'Pulse Buds Lite']));
  for (const p of body.items) {
    expect(p.category, `${p.name} should be Audio`).toBe('Audio');   // every item matches the filter
  }
  // #endregion
  // #region sorted
  const sorted = await (await request.get('/api/products', { params: { sort: 'price-asc', limit: 50 } })).json();
  const prices: number[] = sorted.items.map((p: { price: number }) => p.price);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
  console.log('Cheapest three:', prices.slice(0, 3), '| most expensive:', prices.at(-1));
  // #endregion
});
