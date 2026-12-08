import { test, expect } from '../../fixtures';
import { readCsv, appendCsv } from '../../utils/csv';

// #region csv
test.describe.configure({ mode: 'default' }); // one worker writes the results file, so its header is written once

type Search = { term: string; expectedCount: string; firstResult: string };
const searches = readCsv<Search>('data/searches.csv');

for (const row of searches) {
  test(`search "${row.term}" shows ${row.expectedCount} product(s)`, async ({ productsPage }) => {
    await productsPage.open(row.term);
    const count = Number(row.expectedCount); // CSV values are always text
    if (count === 0) {
      await expect(productsPage.noResults).toBeVisible();
    } else {
      await expect(productsPage.cards).toHaveCount(count);
      await expect(productsPage.names.first()).toHaveText(row.firstResult);
    }
    appendCsv('results/search-results.csv', {
      term: row.term,
      expected: count,
      actual: await productsPage.cards.count(),
    });
  });
}
// #endregion
