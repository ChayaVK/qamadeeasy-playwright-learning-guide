// #region report
import fs from 'node:fs';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}

const products: Product[] = JSON.parse(fs.readFileSync('data/products.json', 'utf-8'));

const outOfStock = products.filter((p) => p.stock === 0);
const stockValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
const byCategory: Record<string, number> = {};
for (const p of products) {
  byCategory[p.category] = (byCategory[p.category] ?? 0) + 1;
}
const cheapest = [...products].sort((a, b) => a.price - b.price)[0];

console.log('PRODUCT REPORT');
console.log('Products:      ', products.length);
console.log('Out of stock:  ', outOfStock.map((p) => p.name).join(', ') || 'none');
console.log('Stock value:   ', '₹' + stockValue.toLocaleString('en-IN'));
console.log('Cheapest:      ', `${cheapest.name} (₹${cheapest.price})`);
console.log('Per category:  ', byCategory);

if (outOfStock.length > 0) {
  console.log(`CHECK FAILED: ${outOfStock.length} product(s) out of stock`);
}
// #endregion
