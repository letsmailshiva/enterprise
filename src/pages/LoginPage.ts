import BasePage from './BasePage';
import { Page } from '@playwright/test';

/**
 * LoginPage POM
 */
export default class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
// added for checking purpose
  emailInput() {
    return (this.page as any).getByLabel('Email') || this.locator('input[name="email"]');
  }

  passwordInput() {
    return (this.page as any).getByLabel('Password') || this.locator('input[name="password"]');
  }

  submitButton() {
    return (this.page as any).getByRole('button', { name: 'Sign in' }) || this.locator('button[type="submit"]');
  }

  async login(email: string, password: string) {
    await this.emailInput().fill(email);
    await this.passwordInput().fill(password);
    await this.submitButton().click();
  }
}
