// #region declare
function addTax(amount: number): number {
  return amount * 1.18;
}
console.log(addTax(1000));
// #endregion

// #region params
function greet(name: string, greeting: string = 'Hello', title?: string): string {
  return `${greeting}, ${title ? title + ' ' : ''}${name}!`;
}
console.log(greet('Asha'));
console.log(greet('Ravi', 'Welcome'));
console.log(greet('Meera', 'Good morning', 'Dr.'));
// #endregion

// #region arrow
const discounted = (price: number, percent: number): number => Math.round(price * (1 - percent / 100));
const isFreeDelivery = (total: number) => total >= 999;
console.log(discounted(13998, 10), isFreeDelivery(1499), isFreeDelivery(499));
// #endregion

// #region void
function logStep(step: string): void {      // returns nothing
  console.log(`STEP: ${step}`);
}
logStep('open the login page');
// #endregion

// #region callback
function runTwice(action: (attempt: number) => void) {   // takes a function as a parameter
  action(1);
  action(2);
}
runTwice((attempt) => console.log('Attempt', attempt));
['Login', 'Cart'].forEach((suite, i) => console.log(i, suite));
// #endregion
