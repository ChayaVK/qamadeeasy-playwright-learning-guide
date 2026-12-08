import { test, expect } from '../../fixtures';
import { log } from '../../utils/logger';

// #region checkout
test(
  'a customer places an order and it is saved',
  { tag: ['@smoke', '@checkout'] },
  async ({ customerApi, checkoutPage }) => {
    await customerApi.emptyCart();
    const speaker = await customerApi.productByName('Zen Mini Speaker');
    await customerApi.addToCart(speaker.id, 1);
    log.info(`Cart has 1 × ${speaker.name} at ₹${speaker.price}`);

    await checkoutPage.open();
    const orderId = await checkoutPage.placeOrder('UPI');
    log.info(`Order ${orderId} placed`);
    await expect(checkoutPage.status).toHaveText('Placed');

    const order = await customerApi.order(orderId); // checked through the API
    expect(order).toMatchObject({ status: 'Placed', payment: 'upi' });
    expect(order.items[0]).toMatchObject({ name: 'Zen Mini Speaker', qty: 1 });
  },
);
// #endregion
