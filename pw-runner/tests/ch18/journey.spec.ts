import { test, expect } from '../../fixtures/shop';

// #region journey
test('a shopper buys a mouse in every browser', { tag: '@journey' }, async ({ loggedInPage: page, shopper }) => {
  await test.step('find the product', async () => {
    await page.goto('/products?search=mouse');
    await page.getByRole('link', { name: 'Aero Wireless Mouse' }).first().click();
    await expect(page.getByRole('heading', { name: 'Aero Wireless Mouse' })).toBeVisible();
  });
  await test.step('add it to the cart', async () => {
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('cart-count')).toHaveText('1');
  });
  await test.step('check out', async () => {
    await page.goto('/cart');
    await expect(page.getByTestId('cart-row')).toHaveCount(1);
    await page.getByRole('link', { name: 'Proceed to checkout' }).click();
    await page.getByRole('button', { name: 'Place order' }).click();
    await expect(page.getByTestId('order-success')).toContainText('has been placed');
  });
  console.log(`${shopper.firstName} placed an order`);
});
// #endregion
