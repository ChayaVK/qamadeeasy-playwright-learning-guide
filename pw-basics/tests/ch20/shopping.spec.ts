import { test, expect, Page } from '@playwright/test';
import fs from 'fs';

// #region helpers
function rupees(text: string | null): number {        // "₹13,998" → 13998
  return Number((text ?? '').replace(/[^0-9]/g, ''));
}

async function emptyCart(page: Page) {
  await page.goto('/cart');
  const table = page.getByTestId('cart-table');
  const empty = page.getByTestId('empty-cart');
  await expect(table.or(empty)).toBeVisible();          // wait until the cart has loaded
  if (await table.isVisible()) {
    page.once('dialog', (d) => d.accept());             // "Remove all items?" → OK
    await page.getByRole('button', { name: 'Empty cart' }).click();
    await expect(empty).toBeVisible();
  }
}
// #endregion

test('a customer buys two Pulse Buds Pro with a coupon', async ({ page }) => {
  // #region login
  await test.step('log in', async () => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
    await page.getByLabel('Password').fill('Customer@123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByText('Hi, Asha')).toBeVisible();
    await emptyCart(page);
  });
  // #endregion

  // #region search
  await test.step('search and open the product', async () => {
    await page.getByRole('searchbox', { name: 'Search products' }).fill('buds');
    await page.getByRole('searchbox', { name: 'Search products' }).press('Enter');
    await expect(page.getByTestId('result-count')).toContainText('"buds"');
    await page.getByRole('link', { name: 'Pulse Buds Pro' }).first().click();
    await expect(page.getByRole('heading', { name: 'Pulse Buds Pro' })).toBeVisible();
  });
  // #endregion

  // #region add
  const price = await test.step('add 2 to the cart', async () => {
    const price = rupees(await page.locator('#product').getByTestId('product-price').textContent());
    await page.getByRole('button', { name: 'Increase quantity' }).click();
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('cart-count')).toHaveText('2');
    console.log('Price of one:', price);
    return price;
  });
  // #endregion

  // #region cart
  await test.step('check the cart and apply QA10', async () => {
    await page.getByTestId('cart-link').click();
    const row = page.getByTestId('cart-row');
    await expect(row).toHaveCount(1);
    expect(rupees(await row.getByTestId('line-total').textContent())).toBe(price * 2);

    await page.getByLabel('Coupon code').fill('QA10');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByTestId('coupon-applied')).toHaveText('QA10 applied');

    const subtotal = rupees(await page.getByTestId('subtotal').textContent());
    const discount = rupees(await page.getByTestId('discount').textContent());
    const total = rupees(await page.getByTestId('total').textContent());
    console.log({ subtotal, discount, total });
    expect(discount).toBe(Math.round(subtotal * 0.1));
    expect(total).toBe(subtotal - discount);
  });
  // #endregion

  // #region order
  const orderId = await test.step('place the order', async () => {
    await page.getByRole('link', { name: 'Proceed to checkout' }).click();
    await page.getByRole('button', { name: 'Place order' }).click();
    const success = page.getByTestId('order-success');
    await expect(success).toContainText('has been placed');
    await expect(page.getByTestId('order-status')).toHaveText('Placed');
    const orderId = (await success.textContent())!.replace(/[^0-9]/g, '');
    console.log('Order placed:', orderId);
    return orderId;
  });
  // #endregion

  // #region invoice
  await test.step('download the invoice', async () => {
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('download-invoice').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe(`invoice-${orderId}.pdf`);
    const bytes = fs.readFileSync(await download.path());
    expect(bytes.subarray(0, 4).toString()).toBe('%PDF');      // the file starts like every PDF
    console.log(download.suggestedFilename(), bytes.length > 1000 ? 'is a PDF of more than 1 KB' : 'is small');
  });
  // #endregion
});
