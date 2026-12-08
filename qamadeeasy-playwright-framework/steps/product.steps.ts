import { expect } from '../fixtures';
import { Given, When, Then, After } from './fixtures';

// #region docstring
Given('the admin has created this product:', async ({ adminApi, ctx }, json: string) => {
  const product = await adminApi.createProduct(JSON.parse(json)); // the doc string arrives as text
  ctx.createdProductId = product.id;
});
// #endregion

// #region search
When('I search for {string}', async ({ productsPage }, term: string) => {
  await productsPage.open(term);
});

Then('I see {int} product(s)', async ({ productsPage }, count: number) => {
  await expect(productsPage.cards).toHaveCount(count);
});

Then('the product {string} costs ₹{int}', async ({ productsPage }, name: string, price: number) => {
  await expect(productsPage.card(name).getByTestId('product-price')).toShowRupees(price);
});
// #endregion

// #region hook
After({ tags: '@removes-product' }, async ({ adminApi, ctx }) => {
  if (ctx.createdProductId) await adminApi.deleteProduct(ctx.createdProductId);
});
// #endregion
