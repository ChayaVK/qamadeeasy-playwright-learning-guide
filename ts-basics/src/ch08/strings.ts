// #region strings
const raw = '  Pulse Buds Pro  ';
const name = raw.trim();
console.log(`[${name}]`, name.length, name.toUpperCase(), name.toLowerCase());
console.log(name.includes('Buds'), name.startsWith('Pulse'), name.endsWith('Max'));
console.log(name.split(' '), name.replace('Pro', 'Max'), name.slice(0, 5));
// #endregion

// #region numbers
const priceText = '₹13,998';
const price = Number(priceText.replace(/[^0-9]/g, ''));   // keep only the digits
console.log(price, price + 2);
console.log(Number('12'), Number('12abc'), parseInt('12abc'), parseFloat('4.5 stars'));
console.log((1499.5).toFixed(2), (13998).toLocaleString('en-IN'));
console.log(0.1 + 0.2, Math.round((0.1 + 0.2) * 100) / 100);   // decimals aren't exact
// #endregion

// #region dates
const order = new Date('2026-12-25T10:30:00');
console.log(order.getFullYear(), order.getMonth() + 1, order.getDate());   // months start at 0!
const delivery = new Date(order);
delivery.setDate(order.getDate() + 5);                    // 5 days later
console.log(delivery.toISOString().slice(0, 10));
console.log(order.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }));
const days = (delivery.getTime() - order.getTime()) / (1000 * 60 * 60 * 24);
console.log('Days between:', days);
// #endregion

// #region regex
const orderIdPattern = /^ORD-\d{4}$/;
console.log(orderIdPattern.test('ORD-1001'), orderIdPattern.test('ORD-12'));
const message = 'Thank you! Your order #1001 has been placed.';
const match = message.match(/#(\d+)/);                     // ( ) captures a part
console.log('Order number:', match?.[1]);
console.log('a@b.com'.match(/^[^@\s]+@[^@\s]+\.[a-z]+$/) ? 'looks like an email' : 'not an email');
// #endregion
