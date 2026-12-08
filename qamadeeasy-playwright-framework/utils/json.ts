import fs from 'fs';

// #region json
/** Reads a JSON file into a typed value. */
export function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, 'utf-8')) as T;
}
// #endregion
