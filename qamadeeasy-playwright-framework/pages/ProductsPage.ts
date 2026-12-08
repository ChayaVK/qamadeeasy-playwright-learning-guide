import { Locator, Page } from '@playwright/test';
import { Header } from '../components/Header';
import { step } from '../utils/step';

// #region products
export class ProductsPage {
  readonly header: Header;
  readonly cards: Locator;
  readonly names: Locator;
  readonly resultCount: Locator;
  readonly noResults: Locator;
  readonly sortBy: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.cards = page.getByTestId('product-card');
    this.names = page.getByTestId('product-name');
    this.resultCount = page.getByTestId('result-count');
    this.noResults = page.getByTestId('no-results');
    this.sortBy = page.getByLabel('Sort by');
  }

  @step()
  async open(search?: string) {
    await this.page.goto(search ? `/products?search=${encodeURIComponent(search)}` : '/products');
  }

  card(name: string): Locator {
    return this.cards.filter({ has: this.page.getByRole('link', { name, exact: true }) });
  }

  @step()
  async openProduct(name: string) {
    await this.page.getByRole('link', { name, exact: true }).first().click();
  }
}
// #endregion
