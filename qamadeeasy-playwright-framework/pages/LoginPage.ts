import { Locator, Page } from '@playwright/test';
import { Header } from '../components/Header';
import { step } from '../utils/step';

// #region login
export class LoginPage {
  readonly header: Header;
  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page);
    this.email = page.getByLabel('Email');
    this.password = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.error = page.getByTestId('login-error');
  }

  @step()
  async open() {
    await this.page.goto('/login');
  }

  @step()
  async login(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
// #endregion
