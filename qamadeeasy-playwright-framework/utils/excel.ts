import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';

// #region cell
/** Turns any kind of Excel cell into a plain value: text, number, boolean or Date. */
export function cellValue(cell: ExcelJS.Cell): string | number | boolean | Date {
  const v = cell.value;
  if (v === null || v === undefined) return ''; // empty cell
  if (v instanceof Date) return v; // date cell
  if (typeof v === 'object') {
    if ('result' in v) return (v.result as string | number) ?? ''; // formula: use its result
    if ('richText' in v) return v.richText.map((t) => t.text).join(''); // text with mixed styles
    if ('text' in v) return String(v.text); // hyperlink
    if ('error' in v) return String(v.error); // #DIV/0! and friends
  }
  return v as string | number | boolean;
}
// #endregion

// #region read
/** Reads one sheet into a list of objects, using the first row as the field names. */
export async function readSheet<T>(file: string, sheetName: string): Promise<T[]> {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(file);
  const sheet = workbook.getWorksheet(sheetName);
  if (!sheet) throw new Error(`No sheet called "${sheetName}" in ${file}`);

  const headers = (sheet.getRow(1).values as unknown[]).slice(1).map((h) => String(h).trim());
  const rows: T[] = [];
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // skip the header
    const item: Record<string, unknown> = {};
    headers.forEach((header, i) => (item[header] = cellValue(row.getCell(i + 1))));
    rows.push(item as T);
  });
  return rows;
}
// #endregion

// #region write
export interface RowResult {
  id: string;
  status: 'Passed' | 'Failed' | 'Skipped';
  orderId?: number;
  actualTotal?: number;
  message?: string;
}

// #region jsonl
/** Saves one row's result straight away, one JSON line per row, so nothing is lost if a worker restarts. */
export function saveResult(file: string, result: RowResult): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.appendFileSync(file, JSON.stringify(result) + '\n');
}

export function loadResults(file: string): RowResult[] {
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, 'utf-8')
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}
// #endregion

/** Copies the data file, adds result columns with colours, and a Summary sheet with formulas. */
export async function writeResults(input: string, output: string, sheetName: string, results: RowResult[]) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(input);
  const sheet = workbook.getWorksheet(sheetName)!;

  const first = sheet.columnCount + 1; // the first free column
  ['Status', 'Order ID', 'Actual total', 'Message'].forEach((title, i) => {
    const cell = sheet.getRow(1).getCell(first + i);
    cell.value = title;
    cell.font = { bold: true };
    sheet.getColumn(first + i).width = i === 3 ? 40 : 13;
  });

  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const result = results.find((r) => r.id === cellValue(row.getCell(1)));
    const status = result?.status ?? 'Skipped';
    row.getCell(first).value = status;
    row.getCell(first + 1).value = result?.orderId ?? null;
    row.getCell(first + 2).value = result?.actualTotal ?? null;
    row.getCell(first + 3).value = result?.message ?? '';
    const colour = { Passed: 'FFC6EFCE', Failed: 'FFFFC7CE', Skipped: 'FFEDEDED' }[status];
    row.getCell(first).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colour } };
  });

  const letter = sheet.getColumn(first).letter; // e.g. "K"
  const summary = workbook.getWorksheet('Summary') ?? workbook.addWorksheet('Summary');
  summary.getColumn(1).width = 12;
  summary.getCell('A1').value = 'Passed';
  summary.getCell('B1').value = {
    formula: `COUNTIF(${sheetName}!${letter}:${letter},"Passed")`,
    result: results.filter((r) => r.status === 'Passed').length,
  };
  summary.getCell('A2').value = 'Failed';
  summary.getCell('B2').value = {
    formula: `COUNTIF(${sheetName}!${letter}:${letter},"Failed")`,
    result: results.filter((r) => r.status === 'Failed').length,
  };
  summary.getCell('A3').value = 'Run on';
  summary.getCell('B3').value = new Date();
  summary.getCell('B3').numFmt = 'dd-mmm-yyyy hh:mm';

  await workbook.xlsx.writeFile(output);
}
// #endregion
