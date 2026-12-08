// #region literal
const product = {
  id: 27,
  name: 'Aero Wireless Mouse',
  price: 1499,
  inStock: true,
};
console.log(product.name, product['price']);
product.price = 1399;                       // change a field
console.log(product);
// #endregion

// #region interface
interface User {
  name: string;
  email: string;
  role: 'customer' | 'admin';             // only these two words allowed
  phone?: string;                         // optional
  readonly id: number;                    // can't be changed after creation
}
const asha: User = { id: 1, name: 'Asha', email: 'customer@qamadeeasy.shop', role: 'customer' };
console.log(asha.name, asha.role, asha.phone ?? '(no phone)');
// #endregion

// #region type
type Browser = 'chromium' | 'firefox' | 'webkit';
type TestResult = { title: string; browser: Browser; passed: boolean; ms: number };
const result: TestResult = { title: 'login works', browser: 'webkit', passed: true, ms: 812 };
console.log(result);
// #endregion

// #region record
const stockByCategory: Record<string, number> = { Phones: 6, Laptops: 5, Audio: 7 };
for (const [category, count] of Object.entries(stockByCategory)) {
  console.log(category.padEnd(8), count);
}
console.log(Object.keys(stockByCategory));
// #endregion

// #region destructure
const { name, price } = product;            // take fields out into variables
console.log(name, price);
function describe({ title, ms }: TestResult) {   // the same trick in a parameter
  return `${title} took ${ms} ms`;
}
console.log(describe(result));
const copy = { ...product, price: 999 };    // copy with one change
console.log(copy.price, product.price);
// #endregion

// #region json
const text = JSON.stringify(asha);                       // object → text
console.log(text);
const back = JSON.parse('{"name":"Ravi","passed":18}');  // text → object
console.log(back.name, back.passed + 1);
console.log(JSON.stringify({ items: [1, 2] }, null, 2));  // pretty-printed
// #endregion
