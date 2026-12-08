function addTax(amount: number): number {
  return amount * 1.18;
}
console.log(addTax(1000));

function greet(name: string, greeting: string = 'Hello', title?: string): string {
  return `${greeting}, ${title ? title + ' ' : ''}${name}!`;
}
console.log(greet('Asha'));
console.log(greet('Ravi', 'Welcome'));
console.log(greet('Meera', 'Good morning', 'Dr.'));

const discounted = (price: number, percent: number): number => Math.round(price * (1 - percent / 100));
const isFreeDelivery = (total: number) => total >= 999;
console.log(discounted(13998, 10), isFreeDelivery(1499), isFreeDelivery(499));

function logStep(step: string): void {      // returns nothing
  console.log(`STEP: ${step}`);
}
logStep('open the login page');

function runTwice(action: (attempt: number) => void) {   // takes a function as a parameter
  action(1);
  action(2);
}
runTwice((attempt) => console.log('Attempt', attempt));
['Login', 'Cart'].forEach((suite, i) => console.log(i, suite));
