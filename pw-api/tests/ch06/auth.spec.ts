import { test, expect, request as playwrightRequest } from '@playwright/test';

// #region token
test('log in, then use the token', async ({ request }) => {
  const login = await request.post('/api/auth/login', {
    data: { email: 'customer@qamadeeasy.shop', password: 'Customer@123' },
  });
  await expect(login).toBeOK();
  const { token, user } = await login.json();
  console.log('Token starts with:', token.slice(0, 8) + '…', '| user:', user.name, user.role);

  const me = await request.get('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } });
  await expect(me).toBeOK();
  console.log('/api/auth/me says:', (await me.json()).email);
});
// #endregion

// #region context
test('a request context that always sends the token', async () => {
  const anon = await playwrightRequest.newContext({ baseURL: 'http://localhost:3000' });
  const { token } = await (await anon.post('/api/auth/login', {
    data: { email: 'admin@qamadeeasy.shop', password: 'Admin@123' },
  })).json();

  const admin = await playwrightRequest.newContext({
    baseURL: 'http://localhost:3000',
    extraHTTPHeaders: { Authorization: `Bearer ${token}` },   // added to every request
  });
  const users = await admin.get('/api/users');
  await expect(users).toBeOK();
  console.log('Admin can list', (await users.json()).total ?? '', 'users');

  await admin.dispose();                                     // close contexts you create
  await anon.dispose();
});
// #endregion

// #region cookie
test('the session cookie works too', async ({ request }) => {
  await request.post('/api/auth/login', { data: { email: 'customer2@qamadeeasy.shop', password: 'Customer@123' } });
  const me = await request.get('/api/auth/me');               // no header: the cookie is sent automatically
  console.log('Logged in by cookie as:', (await me.json()).name);
  const state = await request.storageState();
  console.log('Cookies held:', state.cookies.map((c) => c.name));
});
// #endregion

// #region roles
const rules = [
  { method: 'GET', path: '/api/users', customer: 403, admin: 200 },
  { method: 'GET', path: '/api/orders', customer: 200, admin: 200 },
  { method: 'DELETE', path: '/api/products/999', customer: 403, admin: 404 },
];
const people = {
  customer: { email: 'customer@qamadeeasy.shop', password: 'Customer@123' },
  admin: { email: 'admin@qamadeeasy.shop', password: 'Admin@123' },
};

for (const role of ['customer', 'admin'] as const) {
  test(`role checks for ${role}`, async ({ request }) => {
    const { token } = await (await request.post('/api/auth/login', { data: people[role] })).json();
    for (const rule of rules) {
      const response = await request.fetch(rule.path, {
        method: rule.method,
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log(`${role.padEnd(8)} ${rule.method.padEnd(6)} ${rule.path.padEnd(18)} → ${response.status()}`);
      expect.soft(response.status(), `${role} ${rule.method} ${rule.path}`).toBe(rule[role]);
    }
  });
}
// #endregion
