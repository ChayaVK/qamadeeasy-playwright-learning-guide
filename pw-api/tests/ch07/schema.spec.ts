import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import productSchema from '../../schemas/product.schema.json';
import type { Product, ProductPage } from '../../api/types';

// #region ajv
const ajv = new Ajv({ allErrors: true });          // report every problem, not just the first
addFormats(ajv);                                   // understand "format": "date-time"
const validateProduct = ajv.compile(productSchema);

test('every product matches the schema', async ({ request }) => {
  const page: ProductPage = await (await request.get('/api/products', { params: { limit: 50 } })).json();
  for (const product of page.items) {
    const valid = validateProduct(product);
    expect(valid, `${product.name}: ${ajv.errorsText(validateProduct.errors)}`).toBe(true);
  }
  console.log('Checked', page.items.length, 'products against the schema');
});
// #endregion

// #region broken
test('what a schema failure looks like', async () => {
  const broken = { id: 0, name: 'X', category: 'Toys', price: '499', createdAt: 'yesterday' };
  validateProduct(broken);
  for (const e of validateProduct.errors ?? []) console.log(`${e.instancePath || '(top)'} ${e.message}`);
});
// #endregion

// #region typed
test('typed responses: the editor knows every field', async ({ request }) => {
  const product: Product = await (await request.get('/api/products/12')).json();
  console.log(`${product.name} costs ₹${product.price}, ${product.stock} in stock`);
  expect(product.category).toBe('Audio');
});
// #endregion
