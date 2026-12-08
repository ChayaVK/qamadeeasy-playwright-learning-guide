// #region import
import formatRupees, { rupees, GST } from './utils/money';
import fs from 'node:fs';
import path from 'node:path';

const price = rupees('₹13,998');
console.log(formatRupees(price), '+ GST', formatRupees(Math.round(price * GST)));
// #endregion

// #region fs
const file = path.join('data', 'products.json');            // data/products.json, or data\products.json on Windows
const products = JSON.parse(fs.readFileSync(file, 'utf-8'));
console.log('Read', products.length, 'products from', file);
fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync(path.join('reports', 'count.txt'), `Products: ${products.length}\n`);
console.log('Wrote', fs.readFileSync('reports/count.txt', 'utf-8').trim());
// #endregion

// #region env
const env = process.env.TEST_ENV ?? 'local';
console.log('Running against:', env);
// #endregion
