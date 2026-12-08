import { Locator, Page } from '@playwright/test';
import { Header } from '../components/Header';
import { step } from '../utils/step';
import { rupees } from '../utils/money';

// #region cart
export class CartPage {
  readonly header: Header;
  readonly rows: Locator;
  readonly empty: Locator;
  readonly couponBox: Locator;
  readonly applyButton: Locator;
  readonly couponApplied: Locator;
  readonly couponError: Locator;
  readonly checkoutLink: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.rows = page.getByTestId('cart-row');
    this.empty = page.getByTestId('empty-cart');
    this.couponBox = page.getByLabel('Coupon code');
    this.applyButton = page.getByRole('button', { name: 'Apply' });
    this.couponApplied = page.getByTestId('coupon-applied');
    this.couponError = page.getByTestId('coupon-error');
    this.checkoutLink = page.getByRole('link', { name: 'Proceed to checkout' });
  }

  @step()
  async open() {
    await this.page.goto('/cart');
  }

  row(productName: string): Locator {
    return this.rows.filter({ hasText: productName });
  }

  @step()
  async applyCoupon(code: string) {
    await this.couponBox.fill(code);
    await this.applyButton.click();
    await this.couponApplied.or(this.couponError).waitFor(); // wait until the cart has been re-priced
  }

  @step()
  async totals() {
    const read = async (id: string) => rupees(await this.page.getByTestId(id).textContent());
    await this.page.getByTestId('total').waitFor();
    const hasDiscount = (await this.page.getByTestId('discount').count()) > 0; // only shown with a coupon
    return {
      subtotal: await read('subtotal'),
      discount: hasDiscount ? await read('discount') : 0,
      total: await read('total'),
    };
  }
}
// #endregion
