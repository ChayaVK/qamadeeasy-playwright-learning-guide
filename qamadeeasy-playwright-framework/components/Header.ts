import { Locator, Page } from '@playwright/test';
import { step } from '../utils/step';

// #region header
export class Header {
  readonly searchBox: Locator;
  readonly cartLink: Locator;
  readonly cartCount: Locator;
  readonly userMenu: Locator;
  readonly loginLink: Locator;

  constructor(private readonly page: Page) {
    this.searchBox = page.getByRole('searchbox', { name: 'Search products' });
    this.cartLink = page.getByTestId('cart-link');
    this.cartCount = page.getByTestId('cart-count');
    this.userMenu = page.getByTestId('user-menu');
    this.loginLink = page.getByRole('link', { name: 'Log in' });
  }

  @step()
  async search(term: string) {
    await this.searchBox.fill(term);
    await this.searchBox.press('Enter');
  }

  @step()
  async openCart() {
    await this.cartLink.click();
  }
}
// #endregion
