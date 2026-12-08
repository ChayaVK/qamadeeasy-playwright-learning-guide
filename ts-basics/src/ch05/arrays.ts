// #region create
const browsers: string[] = ['chromium', 'firefox', 'webkit'];
console.log(browsers[0], browsers.length);
browsers.push('msedge');                    // add at the end
console.log(browsers);
console.log('Has webkit?', browsers.includes('webkit'), '| index of firefox:', browsers.indexOf('firefox'));
// #endregion

// #region loops
const prices = [24999, 6999, 1499];
for (let i = 0; i < prices.length; i++) {        // the classic counting loop
  console.log(`Item ${i + 1}: ₹${prices[i]}`);
}
for (const price of prices) {                     // for…of: each value in turn
  if (price > 5000) console.log('Expensive:', price);
}
let page = 1;
while (page <= 3) {                               // repeat while the condition is true
  console.log('Reading page', page);
  page++;
}
// #endregion

// #region methods
const results = [
  { name: 'Asha', passed: 24, failed: 0 },
  { name: 'Ravi', passed: 18, failed: 2 },
  { name: 'Diya', passed: 9, failed: 3 },
];
const names = results.map((r) => r.name);                       // change each item
const withFailures = results.filter((r) => r.failed > 0);       // keep some items
const ravi = results.find((r) => r.name === 'Ravi');            // the first match
const anyFailed = results.some((r) => r.failed > 0);            // at least one?
const allRan = results.every((r) => r.passed > 0);              // every one?
const totalPassed = results.reduce((sum, r) => sum + r.passed, 0);   // add them up
console.log(names, withFailures.length, ravi?.passed, anyFailed, allRan, totalPassed);
// #endregion

// #region sort
const passedCounts = [24, 9, 18, 120];
console.log('sort():', [...passedCounts].sort());                       // compares as text!
console.log('numbers:', [...passedCounts].sort((a, b) => a - b));      // smallest first
console.log('largest first:', [...passedCounts].sort((a, b) => b - a));
// #endregion

// #region spread
const more = [...browsers, 'chrome'];                        // copy and add
const [first, second] = browsers;                            // take the first two
console.log(more.length, first, second, browsers.join(' | '));
// #endregion
