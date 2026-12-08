import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';

// #region csv
/** Reads a CSV file with a header row into a list of objects (all values are text). */
export function readCsv<T = Record<string, string>>(file: string): T[] {
  return parse(fs.readFileSync(file, 'utf-8'), { columns: true, skip_empty_lines: true, trim: true });
}

/** Adds one row to a CSV file, writing the header first if the file is new. */
export function appendCsv(file: string, row: Record<string, unknown>): void {
  const isNew = !fs.existsSync(file);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.appendFileSync(file, stringify([row], { header: isNew }));
}
// #endregion
