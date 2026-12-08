import { Locator, Page } from '@playwright/test';
import { step } from '../utils/step';

export type Payment = 'Cash on delivery' | 'UPI' | 'Card';

export class CheckoutPage {
  readonly fullName: Locator;
  readonly pincode: Locator;
  readonly placeOrderButton: Locator;
  readonly success: Locator;
  readonly status: Locator;

  constructor(private readonly page: Page) {
    this.fullName = page.getByLabel('Full name');
    this.pincode = page.getByLabel('PIN code');
    this.placeOrderButton = page.getByRole('button', { name: 'Place order' });
    this.success = page.getByTestId('order-success');
    this.status = page.getByTestId('order-status');
  }

  @step()
  async open(coupon?: string) {
    await this.page.goto(coupon ? `/checkout?coupon=${coupon}` : '/checkout');
  }

  @step()
  async placeOrder(payment: Payment = 'Cash on delivery'): Promise<number> {
    await this.page.getByLabel(payment, { exact: false }).first().check();
    await this.placeOrderButton.click();
    await this.success.waitFor();
    return Number((await this.success.textContent())!.replace(/[^0-9]/g, ''));
  }
}
