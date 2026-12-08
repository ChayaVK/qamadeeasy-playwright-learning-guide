import { test, expect } from '@playwright/test';

// #region multipart
test('upload a profile picture (multipart)', async ({ request }) => {
  const login = await request.post('/api/auth/login', {
    data: { email: 'customer2@qamadeeasy.shop', password: 'Customer@123' },
  });
  const { token } = await login.json();

  const response = await request.post('/api/profile/avatar', {
    headers: { Authorization: `Bearer ${token}` },
    multipart: {
      avatar: { name: 'me.png', mimeType: 'image/png', buffer: Buffer.from('89504e470d0a1a0a', 'hex') },
    },
  });
  console.log(response.status(), await response.json());
  await expect(response).toBeOK();
});
// #endregion

// #region nofail
test('failOnStatusCode: throw on any 4xx or 5xx', async ({ request }) => {
  try {
    await request.get('/api/products/999', { failOnStatusCode: true });
  } catch (e) {
    console.log((e as Error).message.split('\n')[0]);
  }
});
// #endregion
