import { DataTable } from 'playwright-bdd';
import { expect } from '../fixtures';
import { When, Then } from './fixtures';
import type { Payment } from '../pages/CheckoutPage';

// #region order
When('I place the order, paying with {string}', async ({ checkoutPage, ctx }, payment: Payment) => {
  await checkoutPage.open();
  ctx.orderId = await checkoutPage.placeOrder(payment); // remember it for the next steps
});

Then('I see my order number', async ({ checkoutPage, ctx }) => {
  await expect(checkoutPage.success).toContainText(String(ctx.orderId));
});

Then(
  'the order is saved with {int} lines, paid by {string}',
  async ({ customerApi, ctx }, lines: number, payment: string) => {
    const order = await customerApi.order(ctx.orderId!);
    expect(order.items).toHaveLength(lines);
    expect(order.payment).toBe(payment);
  },
);
// #endregion

// #region address
When('I open the checkout page', async ({ checkoutPage }) => {
  await checkoutPage.open();
});

When('I change the address to:', async ({ page }, table: DataTable) => {
  for (const [label, value] of table.raw()) {
    // raw() = [['Full name', 'A'], ['PIN code', '5600'], ['Phone', '98765']]
    await page.getByLabel(label, { exact: true }).fill(value);
  }
});

When('I try to place the order', async ({ checkoutPage }) => {
  await checkoutPage.placeOrderButton.click();
});

Then('I see these errors:', async ({ checkoutPage }, table: DataTable) => {
  for (const { field, message } of table.hashes()) {
    await expect(checkoutPage.errorFor(field)).toHaveText(message);
  }
});
// #endregion
