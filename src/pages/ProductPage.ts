import BasePage from './BasePage';

export default class ProductPage extends BasePage {
  constructor(page: any) {
    super(page);
  }

  productCardByName(name: string) {
    return (this.page as any).getByTestId?.(`product-${name}`) || this.locator(`.product:has-text("${name}")`);
  }

  addToCartButtonFor(name: string) {
    return this.productCardByName(name).locator('button', { hasText: 'Add to cart' });
  }

  async addProductToCart(name: string) {
    await this.addToCartButtonFor(name).click();
  }
}
