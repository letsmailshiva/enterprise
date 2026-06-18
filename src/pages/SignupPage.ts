import BasePage from './BasePage';
import { Page } from '@playwright/test';

export default class SignupPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  nameInput() {
    return (this.page as any).getByLabel('Full name') || this.locator('input[name="name"]');
  }

  emailInput() {
    return (this.page as any).getByLabel('Email') || this.locator('input[name="email"]');
  }

  passwordInput() {
    return (this.page as any).getByLabel('Password') || this.locator('input[name="password"]');
  }

  submitButton() {
    return (this.page as any).getByRole('button', { name: 'Sign up' }) || this.locator('button[type="submit"]');
  }

  async signup(name: string, email: string, password: string) {
    await this.nameInput().fill(name);
    await this.emailInput().fill(email);
    await this.passwordInput().fill(password);
    await this.submitButton().click();
  }
}
