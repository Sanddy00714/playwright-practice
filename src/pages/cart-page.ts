
import type { Page, Locator } from '@playwright/test';
import { Header } from '../components/header';

export class CartPage {
  readonly page: Page;
  readonly header: Header;
  readonly itemNames: Locator;
  readonly cartItems: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new Header(page);

    this.itemNames = page.getByTestId('inventory-item-name');
    this.cartItems = page.getByTestId('inventory-item');
    this.continueShoppingButton = page.getByRole('button', {
      name: 'Continue Shopping',
    });
    this.checkoutButton = page.getByRole('button', {
      name: 'Checkout',
    });
  }

  async goto() {
    await this.page.goto('/cart.html');
  }

  async remove(productName: string) {
    const product = this.cartItems.filter({
      hasText: productName,
    });

    await product.getByRole('button', {
      name: 'Remove',
    }).click();
  }
}
