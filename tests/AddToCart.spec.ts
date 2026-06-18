import { test, expect } from '@playwright/test';
import ProductPage from '../src/pages/ProductPage';
import CartPage from '../src/pages/CartPage';

test.describe('@regression @sanity Add to cart', () => {
  test('Add product to cart and verify', async ({ page }) => {
    const productPage = new ProductPage(page as any);
    const cart = new CartPage(page as any);

    await productPage.goto('/products');
    const productName = 'Selenium Guide';
    await productPage.addProductToCart(productName);
    await cart.open();
    await expect(await cart.hasProduct(productName)).toBeTruthy();
  });
});
