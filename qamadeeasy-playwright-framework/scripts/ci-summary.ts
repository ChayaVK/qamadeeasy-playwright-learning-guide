// #region summary
// Reads results/junit.xml and prints a Markdown summary.
// In GitHub Actions: npx tsx scripts/ci-summary.ts >> "$GITHUB_STEP_SUMMARY"
import fs from 'node:fs';

const xml = fs.readFileSync('results/junit.xml', 'utf8');
const attr = (name: string) => Number(xml.match(new RegExp(`<testsuites[^>]*\\b${name}="(\\d+)"`))?.[1] ?? 0);

const total = attr('tests');
const failed = attr('failures') + attr('errors');
const skipped = attr('skipped');
const passed = total - failed - skipped;

// each <testcase …>…</testcase> block that contains a <failure> is a failed test
const failedNames = [...xml.matchAll(/<testcase name="([^"]*)" classname="([^"]*)"[^>]*>([\s\S]*?)<\/testcase>/g)]
  .filter((m) => m[3].includes('<failure'))
  .map((m) => `- ${m[2]} › ${m[1]}`);

console.log(`## ${failed === 0 ? '✅' : '❌'} Playwright results\n`);
console.log('| Passed | Failed | Skipped | Total |');
console.log('| --- | --- | --- | --- |');
console.log(`| ${passed} | ${failed} | ${skipped} | ${total} |\n`);
if (failedNames.length) console.log(`### Failed tests\n\n${failedNames.join('\n')}`);
// #endregion
