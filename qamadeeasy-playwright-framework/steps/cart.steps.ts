import { DataTable } from 'playwright-bdd';
import { expect } from '../fixtures';
import { Given, When, Then } from './fixtures';

// #region given
Given('my cart is empty', async ({ customerApi }) => {
  await customerApi.emptyCart();
});

Given('my cart has {int} × {string}', async ({ customerApi }, qty: number, product: string) => {
  const { id } = await customerApi.productByName(product);
  await customerApi.addToCart(id, qty);
});
// #endregion

// #region table
Given('my cart has these products:', async ({ customerApi }, table: DataTable) => {
  for (const row of table.hashes()) {
    // row = { product: 'Pulse Buds Pro', qty: '1' }
    const { id } = await customerApi.productByName(row.product);
    await customerApi.addToCart(id, Number(row.qty));
  }
});
// #endregion

// #region coupon
When('I apply the coupon {string}', async ({ cartPage }, code: string) => {
  await cartPage.open();
  await cartPage.applyCoupon(code);
});

Then('the coupon message says {string}', async ({ cartPage }, message: string) => {
  await expect(cartPage.couponApplied.or(cartPage.couponError)).toHaveText(message);
});

Then('the discount is {int}% of the subtotal', async ({ cartPage }, percent: number) => {
  const { subtotal, discount, total } = await cartPage.totals();
  expect(discount).toBe(Math.round((subtotal * percent) / 100));
  expect(total).toBe(subtotal - discount);
});

Then('the total is ₹{int}', async ({ cartPage }, expected: number) => {
  const { total } = await cartPage.totals();
  expect(total).toBe(expected);
});
// #endregion
