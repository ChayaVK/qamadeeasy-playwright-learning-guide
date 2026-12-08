import { test, expect, type APIRequestContext } from '@playwright/test';

// #region helper
// Logs in through the API and returns the token (used by several tests below)
async function tokenFor(request: APIRequestContext, email: string, password: string) {
  const r = await request.post('/api/auth/login', { data: { email, password } });
  return (await r.json()).token as string;
}
// #endregion

// #region e400
test('400: the server lists what is wrong', async ({ request }) => {
  const response = await request.post('/api/auth/register', { data: { name: 'A', email: 'not-an-email', password: 'short' } });
  expect(response.status()).toBe(400);
  const body = await response.json();
  console.log(body);
  expect(body.errors).toHaveProperty('email', 'Enter a valid email address');
});
// #endregion

// #region e401
test('401: no token', async ({ request }) => {
  const response = await request.get('/api/cart');
  expect(response.status()).toBe(401);
  expect((await response.json()).error).toBe('Unauthorized');
});
// #endregion

// #region e403
test('403: a customer may not add products', async ({ request }) => {
  const token = await tokenFor(request, 'customer@qamadeeasy.shop', 'Customer@123');
  const response = await request.post('/api/products', {
    headers: { Authorization: `Bearer ${token}` },
    data: { name: 'Free Phone', brand: 'Nova', category: 'Phones', price: 1, stock: 1 },
  });
  expect(response.status()).toBe(403);
});
// #endregion

// #region e404
test('404: no such product', async ({ request }) => {
  const response = await request.get('/api/products/999');
  expect(response.status()).toBe(404);
  expect(await response.json()).toEqual({ error: 'Not Found', message: 'No product with id 999' });
});
// #endregion

// #region e409
test('409: an out-of-stock product cannot go in the cart', async ({ request }) => {
  const token = await tokenFor(request, 'customer2@qamadeeasy.shop', 'Customer@123');
  const response = await request.post('/api/cart/items', {
    headers: { Authorization: `Bearer ${token}` },
    data: { productId: 30, qty: 1 },                      // Zen Webcam HD: stock 0
  });
  expect(response.status()).toBe(409);
  console.log((await response.json()).message);
});
// #endregion

// #region boundary
// Each row uses a different product, so rows running at the same time never share a cart line
const quantities = [
  { qty: 0, status: 400, productId: 27 },
  { qty: -1, status: 400, productId: 24 },
  { qty: 1.5, status: 400, productId: 29 },
  { qty: 1, status: 201, productId: 23 },
  { qty: 10, status: 201, productId: 13 },   // the most allowed per item
  { qty: 11, status: 409, productId: 20 },   // one more than allowed
];
for (const { qty, status, productId } of quantities) {
  test(`cart quantity ${qty} → ${status}`, async ({ request }) => {
    const token = await tokenFor(request, 'customer2@qamadeeasy.shop', 'Customer@123');
    const headers = { Authorization: `Bearer ${token}` };
    const response = await request.post('/api/cart/items', { headers, data: { productId, qty } });
    expect(response.status()).toBe(status);
    await request.delete('/api/cart', { headers });          // leave the cart empty again
  });
}
// #endregion
