import { Page, Locator } from '@playwright/test';

/**
 * BasePage: common page actions and helpers used across all page objects.
 */
export default class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path = '/') {
    await this.page.goto(path);
  }

  locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  getByRole(role: any, options?: any) {
    return (this.page as any).getByRole(role, options);
  }

  async click(selector: string) {
    await this.page.locator(selector).click();
  }

  async fill(selector: string, value: string) {
    await this.page.locator(selector).fill(value);
  }

  async text(selector: string) {
    return await this.page.locator(selector).textContent();
  }

  async isVisible(selector: string) {
    return await this.page.locator(selector).isVisible();
  }
}
