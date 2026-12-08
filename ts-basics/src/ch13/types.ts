// #region generic
const names: Array<string> = ['Asha', 'Ravi'];          // the same as string[]
const counts = new Map<string, number>();                 // keys are strings, values numbers
counts.set('passed', 24);
counts.set('failed', 2);
console.log(names, counts.get('passed'), counts.size);

function firstOf<T>(list: T[]): T | undefined {           // works for a list of anything
  return list[0];
}
console.log(firstOf([3, 1, 2]), firstOf(['x', 'y']));
// #endregion
