import { test, expect } from '@playwright/test';
import fs from 'fs';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { ApiClient } from '../../api/ApiClient';
import { config } from '../../config/env';

const schema = JSON.parse(fs.readFileSync('schemas/product.schema.json', 'utf-8'));
const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
const validate = ajv.compile(schema);

// #region api
test('every product matches the schema', { tag: '@api' }, async ({ request }) => {
  const page = await new ApiClient(request).products({ limit: 50 });
  for (const product of page.items) {
    expect(validate(product), `${product.name}: ${ajv.errorsText(validate.errors)}`).toBe(true);
  }
});

test('the admin can create and delete a product', { tag: '@api' }, async ({ request }) => {
  const admin = await new ApiClient(request).login(config.admin.email, config.admin.password);
  const product = await admin.createProduct({
    name: `API Test Cable ${Date.now()}`,
    brand: 'Kite',
    category: 'Accessories',
    price: 199,
    stock: 3,
  });
  expect(validate(product)).toBe(true);
  await admin.deleteProduct(product.id);
});
// #endregion
