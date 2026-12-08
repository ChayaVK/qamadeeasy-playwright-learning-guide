// #region promise
function fetchPrice(name: string, ms: number): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(name.length * 1000), ms);   // the answer arrives later
  });
}

const pending = fetchPrice('Pulse Buds Pro', 300);
console.log('Right away I have:', pending);                 // not a number yet
pending.then((price) => console.log('Later, the price:', price));
// #endregion
