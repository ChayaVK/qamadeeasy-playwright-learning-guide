// #region let
const shopName = 'QAMadeEasy Shop';     // never changes
let itemsInCart = 0;                       // will change
itemsInCart = itemsInCart + 2;
itemsInCart++;                             // add 1
console.log(shopName, 'cart has', itemsInCart, 'items');
// #endregion

// #region types
const productName: string = 'Pulse Buds Pro';
const price: number = 6999;
const inStock: boolean = true;
const rating = 4.5;                        // TypeScript works out: number
console.log(typeof productName, typeof price, typeof inStock, typeof rating);
// #endregion

// #region template
const qty = 2;
console.log('Total: ₹' + price * qty);                       // joining with +
console.log(`Total for ${qty} × ${productName}: ₹${price * qty}`);   // a template string
// #endregion

// #region special
let coupon: string | undefined;            // nothing assigned yet
console.log('Coupon:', coupon);
let discount: number | null = null;        // "no value", on purpose
console.log('Discount:', discount);
// #endregion

// #region maths
console.log(10 + 3, 10 - 3, 10 * 3, 10 / 3, 10 % 3, 2 ** 3);
console.log(Math.round(1399.6), Math.floor(9.99), Math.max(3, 8, 5));
// #endregion
