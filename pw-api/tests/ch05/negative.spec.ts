import { test, expect } from '@playwright/test';

async function tokenFor(request: import('@playwright/test').APIRequestContext, email: string, password: string) {
  const r = await request.post('/api/auth/login', { data: { email, password } });
  return (await r.json()).token as string;
}

test('400: the server lists what is wrong', async ({ request }) => {
  const response = await request.post('/api/auth/register', { data: { name: 'A', email: 'not-an-email', password: 'short' } });
  expect(response.status()).toBe(400);
  const body = await response.json();
  console.log(body);
  expect(body.errors).toHaveProperty('email', 'Enter a valid email address');
});

test('401: no token', async ({ request }) => {
  const response = await request.get('/api/cart');
  expect(response.status()).toBe(401);
  expect((await response.json()).error).toBe('Unauthorized');
});

test('403: a customer may not add products', async ({ request }) => {
  const token = await tokenFor(request, 'customer@qamadeeasy.shop', 'Customer@123');
  const response = await request.post('/api/products', {
    headers: { Authorization: `Bearer ${token}` },
    data: { name: 'Free Phone', brand: 'Nova', category: 'Phones', price: 1, stock: 1 },
  });
  expect(response.status()).toBe(403);
});

test('404: no such product', async ({ request }) => {
  const response = await request.get('/api/products/999');
  expect(response.status()).toBe(404);
  expect(await response.json()).toEqual({ error: 'Not Found', message: 'No product with id 999' });
});

test('409: an out-of-stock product cannot go in the cart', async ({ request }) => {
  const token = await tokenFor(request, 'customer2@qamadeeasy.shop', 'Customer@123');
  const response = await request.post('/api/cart/items', {
    headers: { Authorization: `Bearer ${token}` },
    data: { productId: 30, qty: 1 },                      // Zen Webcam HD: stock 0
  });
  expect(response.status()).toBe(409);
  console.log((await response.json()).message);
});

const quantities = [
  { qty: 0, status: 400 },
  { qty: -1, status: 400 },
  { qty: 1.5, status: 400 },
  { qty: 1, status: 201 },
];
for (const { qty, status } of quantities) {
  test(`cart quantity ${qty} → ${status}`, async ({ request }) => {
    const token = await tokenFor(request, 'customer2@qamadeeasy.shop', 'Customer@123');
    const headers = { Authorization: `Bearer ${token}` };
    const response = await request.post('/api/cart/items', { headers, data: { productId: 27, qty } });
    expect(response.status()).toBe(status);
    await request.delete('/api/cart', { headers });          // leave the cart empty again
  });
}
