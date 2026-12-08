// #region class
class Cart {
  items: string[] = [];                  // a field: data each cart keeps

  add(item: string): void {              // a method: something a cart can do
    this.items.push(item);
  }

  count(): number {
    return this.items.length;
  }
}

const ashaCart = new Cart();             // make an object from the class
const raviCart = new Cart();
ashaCart.add('Pulse Buds Pro');
ashaCart.add('Aero Wireless Mouse');
raviCart.add('Nova X1 Phone');
console.log('Asha has', ashaCart.count(), '| Ravi has', raviCart.count());
// #endregion

// #region ctor
class Tester {
  constructor(
    public readonly name: string,        // a field filled from the constructor
    private passed: number = 0,          // private: only code inside the class can use it
  ) {}

  recordPass(): void {
    this.passed++;
  }

  summary(): string {
    return `${this.name} passed ${this.passed} test(s)`;
  }
}
const asha = new Tester('Asha');
asha.recordPass();
asha.recordPass();
console.log(asha.summary());
// asha.passed = 99;   ← error: 'passed' is private
// #endregion

// #region extends
class Account {
  constructor(protected email: string) {}
  describe(): string {
    return `Account ${this.email}`;
  }
}
class AdminAccount extends Account {      // an AdminAccount IS an Account, plus more
  canOpenAdminPanel = true;
  describe(): string {                     // replace the parent's version
    return `${super.describe()} (admin)`;
  }
}
const admin = new AdminAccount('admin@qamadeeasy.shop');
console.log(admin.describe(), admin.canOpenAdminPanel);
// #endregion

// #region compose
class Header {
  cartCount = 0;
}
class ProductPage {
  header = new Header();                   // a ProductPage HAS a Header
  open(name: string) {
    console.log('Opening', name, '| cart shows', this.header.cartCount);
  }
}
new ProductPage().open('Pulse Buds Pro');
// #endregion
