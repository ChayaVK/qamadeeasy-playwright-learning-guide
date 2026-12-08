import { test, expect } from '../../fixtures';

// #region cart
test.beforeEach(async ({ customerApi }) => {
  await customerApi.emptyCart(); // fast, reliable starting point
});

test('add a product from its page', { tag: ['@smoke', '@cart'] }, async ({ productsPage, productPage, cartPage }) => {
  await productsPage.open('mouse');
  await productsPage.openProduct('Aero Wireless Mouse');
  await productPage.addToCart(2);
  await expect(productPage.header.cartCount).toHaveText('2');

  await cartPage.open();
  await expect(cartPage.rows).toHaveCount(1);
  await expect(cartPage.row('Aero Wireless Mouse').getByTestId('line-total')).toShowRupees(2998);
});

test('QA10 takes 10% off', { tag: '@cart' }, async ({ customerApi, cartPage }) => {
  const buds = await customerApi.productByName('Pulse Buds Pro');
  await customerApi.addToCart(buds.id, 2); // set up through the API

  await cartPage.open();
  await cartPage.applyCoupon('QA10');
  await expect(cartPage.couponApplied).toHaveText('QA10 applied');
  const { subtotal, discount, total } = await cartPage.totals();
  expect(discount).toBe(Math.round(subtotal * 0.1));
  expect(total).toBe(subtotal - discount);
});
// #endregion
