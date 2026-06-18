import BasePage from './BasePage';

export default class CartPage extends BasePage {
  constructor(page: any) {
    super(page);
  }

  cartItems() {
    return this.locator('.cart-item');
  }

  async hasProduct(name: string) {
    return await this.page.locator(`.cart-item:has-text("${name}")`).isVisible();
  }

  async open() {
    await this.goto('/cart');
  }
}
