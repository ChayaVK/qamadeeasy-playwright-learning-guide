import { test, expect } from '../../fixtures';
import { readSheet, writeResults, saveResult, loadResults } from '../../utils/excel';
import { log } from '../../utils/logger';

// #region types
interface OrderRow {
  ID: string;
  Product: string;
  Price: number;
  Qty: number;
  Subtotal: number;
  Coupon: string;
  Payment: 'UPI' | 'Cash on delivery' | 'Card';
  'Expected total': number;
  Run: 'Yes' | 'No';
  'Added on': Date;
}
// #endregion

// #region load
const DATA = 'data/checkout-data.xlsx';
const rows = await readSheet<OrderRow>(DATA, 'Orders');
const RESULTS = 'results/checkout-results.jsonl'; // emptied by the setup project before each run

test.describe.configure({ mode: 'default' }); // run the rows in order, in one worker
// #endregion

// #region write
test.afterAll(async () => {
  const results = loadResults(RESULTS); // every row so far, even from an earlier worker
  await writeResults(DATA, 'results/checkout-results.xlsx', 'Orders', results);
  console.log(`Results written to results/checkout-results.xlsx (${results.length} rows run)`);
});
// #endregion

// #region tests
for (const row of rows) {
  test(`${row.ID}: ${row.Qty} × ${row.Product}${row.Coupon ? ' with ' + row.Coupon : ''}`, async ({
    customerApi,
    cartPage,
    checkoutPage,
    page,
  }) => {
    test.skip(row.Run !== 'Yes', 'Run is "No" in the data file');
    log.info(`Row ${row.ID}: subtotal ${row.Subtotal}, added on ${row['Added on'].toDateString()}`);

    try {
      await customerApi.emptyCart();
      const product = await customerApi.productByName(row.Product);
      await customerApi.addToCart(product.id, row.Qty);

      await cartPage.open();
      if (row.Coupon) await cartPage.applyCoupon(row.Coupon);
      await expect(cartPage.rows).toHaveCount(1);
      const { total } = await cartPage.totals();
      expect(total, `cart total for ${row.ID}`).toBe(row['Expected total']);

      await cartPage.checkoutLink.click();
      const orderId = await checkoutPage.placeOrder(row.Payment);
      await expect(page.getByTestId('order-total')).toShowRupees(row['Expected total']);
      saveResult(RESULTS, { id: row.ID, status: 'Passed', orderId, actualTotal: total });
    } catch (error) {
      saveResult(RESULTS, { id: row.ID, status: 'Failed', message: (error as Error).message.split('\n')[0] });
      throw error; // still fail the test
    }
  });
}
// #endregion
