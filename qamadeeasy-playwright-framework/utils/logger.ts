import { test } from '@playwright/test';

// #region logger
type Level = 'info' | 'warn' | 'error';

/** Prints a timestamped line, and keeps every line in the test's report as a "log" attachment. */
export const log = {
  info: (message: string) => write('info', message),
  warn: (message: string) => write('warn', message),
  error: (message: string) => write('error', message),
};

const lines = new Map<string, string[]>();

function write(level: Level, message: string) {
  const line = `${new Date().toISOString().slice(11, 23)} ${level.toUpperCase().padEnd(5)} ${message}`;
  if (process.env.LOG_LEVEL !== 'silent') console.log(line);
  const id = test.info().testId;
  lines.set(id, [...(lines.get(id) ?? []), line]);
}

/** Called after each test (by the auto fixture in fixtures/index.ts). */
export async function attachLog() {
  const info = test.info();
  const mine = lines.get(info.testId);
  if (mine?.length) {
    await info.attach('log', { body: mine.join('\n'), contentType: 'text/plain' });
    lines.delete(info.testId);
  }
}
// #endregion
