import ExcelJS from 'exceljs';
import { readSheet, cellValue } from '../utils/excel';

// #region show
// Prints the results workbook, to check what the tests wrote.
async function main() {
  const file = 'results/checkout-results.xlsx';
  const rows = await readSheet<Record<string, unknown>>(file, 'Orders');
  for (const r of rows) {
    console.log(
      `${r.ID}  ${String(r.Product).padEnd(20)} expected ${String(r['Expected total']).padStart(5)}  ` +
        `${String(r.Status).padEnd(7)}  order ${r['Order ID'] || '-'}`,
    );
  }
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(file);
  const summary = workbook.getWorksheet('Summary')!;
  const passed = summary.getCell('B1');
  console.log('Summary: Passed =', cellValue(passed), '| formula:', (passed.value as { formula: string }).formula);
}
await main();
// #endregion
