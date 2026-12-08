import { test, expect } from '@playwright/test';
import { ApiClient } from '../../api/ApiClient';

// #region setup
test('cart set up through the API, checked in the browser', async ({ page }) => {
  const api = new ApiClient(page.request);                  // page.request shares the page's cookies,
  await api.login('diya.menon@example.com', 'Customer@123');  // so this logs the browser in too
  await api.emptyCart();
  await api.addToCart(27, 2);                               // 2 × Aero Wireless Mouse

  await page.goto('/cart');                                 // no login form, no clicking
  await expect(page.getByText('Hi, Diya')).toBeVisible();
  await expect(page.getByTestId('cart-row')).toHaveCount(1);
  await expect(page.getByTestId('item-qty')).toHaveText('2');
  await expect(page.getByTestId('total')).toContainText('2,998');
});
// #endregion

// #region verify
test('order placed in the browser, checked through the API', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
  await page.getByLabel('Password').fill('Customer@123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByText('Hi, Asha')).toBeVisible();

  await page.request.delete('/api/cart');                   // the browser's own cookie is used
  await page.request.post('/api/cart/items', { data: { productId: 12, qty: 1 } });
  await page.goto('/checkout');
  await page.getByRole('button', { name: 'Place order' }).click();
  const success = page.getByTestId('order-success');
  await expect(success).toBeVisible();
  const orderId = Number((await success.textContent())!.replace(/[^0-9]/g, ''));

  const order = await (await page.request.get(`/api/orders/${orderId}`)).json();
  console.log('API says order', order.id, 'is', order.status, 'for ₹' + order.total);
  expect(order.status).toBe('Placed');
  expect(order.items[0]).toMatchObject({ name: 'Pulse Buds Pro', qty: 1 });
});
// #endregion
