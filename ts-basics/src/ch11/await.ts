function fetchPrice(name: string, ms: number): Promise<number> {
  return new Promise((resolve) => setTimeout(() => resolve(name.length * 1000), ms));
}

// #region await
async function checkout(): Promise<number> {
  console.log('1. asking for the phone price');
  const phone = await fetchPrice('Nova X1 Phone', 300);     // wait here for the answer
  console.log('2. phone costs', phone);
  const mouse = await fetchPrice('Aero Mouse', 300);
  console.log('3. mouse costs', mouse);
  return phone + mouse;
}

const total = await checkout();
console.log('4. total', total);
// #endregion

// #region all
console.time('one after another');
await fetchPrice('a', 500);
await fetchPrice('b', 500);
console.timeEnd('one after another');

console.time('both at once');
const [a, b] = await Promise.all([fetchPrice('a', 500), fetchPrice('b', 500)]);
console.timeEnd('both at once');
console.log(a, b);
// #endregion
