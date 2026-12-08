import { Locator, Page } from '@playwright/test';
import { Header } from '../components/Header';
import { step } from '../utils/step';
import { rupees } from '../utils/money';

export class ProductPage {
  readonly header: Header;
  readonly title: Locator;
  readonly price: Locator;
  readonly increase: Locator;
  readonly addToCartButton: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.title = page.getByRole('heading', { level: 1 });
    this.price = page.locator('#product').getByTestId('product-price');
    this.increase = page.getByRole('button', { name: 'Increase quantity' });
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
  }

  async priceValue(): Promise<number> {
    return rupees(await this.price.textContent());
  }

  @step()
  async addToCart(qty = 1) {
    for (let i = 1; i < qty; i++) await this.increase.click();
    await this.addToCartButton.click();
  }
}
