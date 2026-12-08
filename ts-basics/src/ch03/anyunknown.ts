// #region any
let anything: any = 'text';
anything = 42;                 // allowed: any switches checking off
console.log(anything.toUpperCase?.() ?? 'no toUpperCase on a number');

let notSure: unknown = 'QA10';
if (typeof notSure === 'string') {
  console.log(notSure.toUpperCase());   // allowed only after checking the type
}
// #endregion
