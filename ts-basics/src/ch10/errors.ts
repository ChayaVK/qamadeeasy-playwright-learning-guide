// #region trycatch
function parsePrice(text: string): number {
  const value = Number(text.replace(/[₹,]/g, ''));
  if (Number.isNaN(value)) {
    throw new Error(`Not a price: "${text}"`);     // stop and report a problem
  }
  return value;
}

for (const text of ['₹1,499', 'free']) {
  try {
    console.log('Parsed:', parsePrice(text));
  } catch (error) {
    console.log('Caught:', (error as Error).message);
  } finally {
    console.log('Checked', text);                  // runs either way
  }
}
// #endregion
