function save(item: string): Promise<void> {
  return new Promise((resolve) => setTimeout(() => {
    console.log('saved', item);
    resolve();
  }, 200));
}

// #region forgot
async function withoutAwait() {
  save('cart');                              // no await: the promise "floats"
  console.log('done?');                       // runs before the save has finished
}
async function withAwait() {
  await save('order');
  console.log('done, for sure');
}
await withoutAwait();
await withAwait();
// #endregion
