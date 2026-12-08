import { test, expect } from '@playwright/test';

test.describe.configure({ mode: 'serial' });   // each step uses the product made by the one before

let token: string;
let productId: number;

// #region login
test.beforeAll(async ({ request }) => {
  const login = await request.post('/api/auth/login', {
    data: { email: 'admin@qamadeeasy.shop', password: 'Admin@123' },   // sent as JSON
  });
  expect(login.status()).toBe(200);
  token = (await login.json()).token;
});
// #endregion

// #region post
test('POST creates a product', async ({ request }) => {
  const response = await request.post('/api/products', {
    headers: { Authorization: `Bearer ${token}` },
    data: { name: 'Kite HDMI Cable', brand: 'Kite', category: 'Accessories', price: 599, stock: 40 },
  });
  expect(response.status()).toBe(201);                 // 201 Created
  const product = await response.json();
  productId = product.id;
  console.log('Created product', productId, product.name);
});
// #endregion

// #region put
test('PUT replaces it, PATCH changes one field', async ({ request }) => {
  const auth = { Authorization: `Bearer ${token}` };
  const put = await request.put(`/api/products/${productId}`, {
    headers: auth,
    data: { name: 'Kite HDMI Cable 2m', brand: 'Kite', category: 'Accessories', price: 649, stock: 40 },
  });
  expect(put.status()).toBe(200);

  const patch = await request.patch(`/api/products/${productId}`, { headers: auth, data: { price: 549 } });
  expect(patch.status()).toBe(200);
  const updated = await patch.json();
  console.log('After PUT and PATCH:', updated.name, updated.price);
  expect(updated).toMatchObject({ name: 'Kite HDMI Cable 2m', price: 549 });
});
// #endregion

// #region delete
test('DELETE removes it', async ({ request }) => {
  const del = await request.delete(`/api/products/${productId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  expect(del.status()).toBe(204);                      // 204 No Content: done, nothing to send back
  const gone = await request.get(`/api/products/${productId}`);
  expect(gone.status()).toBe(404);
  console.log('After DELETE, GET answers', gone.status());
});
// #endregion
