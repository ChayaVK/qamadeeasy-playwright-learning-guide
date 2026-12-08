import { test, expect } from '@playwright/test';
import { ApiClient } from '../../api/ApiClient';

// #region journey
test('a customer buys through the API, from login to invoice', async ({ request }) => {
  const api = new ApiClient(request);
  await api.login('kabir.bose@example.com', 'Customer@123');
  await api.emptyCart();

  const buds = (await api.listProducts({ search: 'Pulse Buds Pro' })).items[0];
  const cart = await api.addToCart(buds.id, 2);
  expect(cart.subtotal).toBe(buds.price * 2);

  const order = await api.placeOrder('upi');
  expect(order).toMatchObject({ status: 'Placed', payment: 'upi' });
  console.log(`Order ${order.id}: ${order.items[0].qty} × ${order.items[0].name} = ₹${order.total}`);

  const invoice = await request.get(`/api/orders/${order.id}/invoice`);
  await expect(invoice).toBeOK();
  expect(invoice.headers()['content-type']).toBe('application/pdf');
  expect((await invoice.body()).subarray(0, 4).toString()).toBe('%PDF');
  console.log('Invoice:', (await invoice.body()).length, 'bytes of PDF');
});
// #endregion
