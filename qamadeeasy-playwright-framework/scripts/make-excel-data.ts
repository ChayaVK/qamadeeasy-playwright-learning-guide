import ExcelJS from 'exceljs';

// #region make
// Builds data/checkout-data.xlsx. Testers normally edit the file in Excel; this script shows how it was made.
async function main() {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Orders');

  sheet.columns = [
    { header: 'ID', key: 'id', width: 6 },
    { header: 'Product', key: 'product', width: 24 },
    { header: 'Price', key: 'price', width: 9 },
    { header: 'Qty', key: 'qty', width: 6 },
    { header: 'Subtotal', key: 'subtotal', width: 10 },
    { header: 'Coupon', key: 'coupon', width: 12 },
    { header: 'Payment', key: 'payment', width: 18 },
    { header: 'Expected total', key: 'expectedTotal', width: 14 },
    { header: 'Run', key: 'run', width: 6 },
    { header: 'Added on', key: 'addedOn', width: 12 },
  ];

  const rows = [
    ['TC01', 'Pulse Buds Pro', 6999, 2, 'QA10', 'UPI', 12598, 'Yes'],
    ['TC02', 'Aero Wireless Mouse', 1499, 1, 'WELCOME100', 'Cash on delivery', 1399, 'Yes'],
    ['TC03', 'Kite USB-C Cable 2m', 499, 1, '', 'Card', 548, 'Yes'],
    ['TC04', 'Zen Mini Speaker', 1999, 3, 'FLAT500', 'UPI', 5497, 'Yes'],
    ['TC05', 'Lumo Soundbar 2.1', 14999, 1, 'EXPIRED20', 'UPI', 14999, 'No'],
  ] as const;

  rows.forEach(([id, product, price, qty, coupon, payment, expectedTotal, run], i) => {
    const r = i + 2; // row 1 is the header
    sheet.addRow({
      id,
      product,
      price,
      qty,
      coupon,
      payment,
      expectedTotal,
      run,
      subtotal: { formula: `C${r}*D${r}`, result: price * qty }, // a formula, with its value
      addedOn: new Date(2026, 11, 1 + i), // a date cell
    });
  });
  sheet.getRow(1).font = { bold: true };
  sheet.views = [{ state: 'frozen', ySplit: 1 }]; // keep the header visible

  await workbook.xlsx.writeFile('data/checkout-data.xlsx');
  console.log('Wrote data/checkout-data.xlsx with', rows.length, 'rows');
}

await main();
// #endregion
