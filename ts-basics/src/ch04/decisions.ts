// #region if
const total = 1299;
if (total >= 999) {
  console.log('Free delivery');
} else {
  console.log('Delivery charge: ₹49');
}
// #endregion

// #region elseif
const failed: number = 3;           // try 0 or 1 too
let status: string;
if (failed === 0) {
  status = 'Passed';
} else if (failed <= 2) {
  status = 'Needs a look';
} else {
  status = 'Failed';
}
console.log('Suite status:', status);
// #endregion

// #region compare
const typed: string = 'Asha';
console.log(5 === 5, 5 === Number('5'), typed !== 'asha', 7 > 3, 3 >= 3);
console.log(true && false, true || false, !true);
// #endregion

// #region ternary
const stock = 0;
const label = stock > 0 ? 'Add to cart' : 'Out of stock';
console.log(label);
// #endregion

// #region switch
const browser: string = 'firefox';
switch (browser) {
  case 'chromium':
    console.log('Chrome and Edge');
    break;
  case 'firefox':
    console.log('Mozilla Firefox');
    break;
  case 'webkit':
    console.log('Safari');
    break;
  default:
    console.log('Unknown browser');
}
// #endregion

// #region truthy
for (const value of ['', 'QA10', 0, 42, null, undefined]) {
  console.log(JSON.stringify(value) ?? 'undefined', '→', value ? 'truthy' : 'falsy');
}
// #endregion

// #region nullish
let couponCode: string | undefined;
console.log('Using coupon:', couponCode ?? 'none');      // ?? gives a fallback for null/undefined
const user: { address?: { city: string } } = {};
console.log('City:', user.address?.city);                // ?. stops safely at a missing part
// #endregion
