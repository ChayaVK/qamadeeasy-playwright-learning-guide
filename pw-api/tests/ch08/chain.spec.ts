import { test, expect } from '../../api/fixtures';

// #region chain
test('a new product can be read and found by search', async ({ request, adminApi, tempProduct }) => {
  console.log('Made for this test:', tempProduct.id, tempProduct.name);

  const read = await request.get(`/api/products/${tempProduct.id}`);
  expect(await read.json()).toMatchObject({ name: tempProduct.name, price: 999 });

  const page = await adminApi.listProducts({ search: tempProduct.name });
  expect(page.items.map((p) => p.id)).toEqual([tempProduct.id]);
});
// #endregion
