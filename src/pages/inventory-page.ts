
import type { Page, Locator } from '@playwright/test';
import { Header } from '../components/header';

export class InventoryPage {
  readonly page: Page;
  readonly header: Header;
  readonly inventoryItems: Locator;
  readonly itemNames: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new Header(page);

    this.inventoryItems = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.sortDropdown = page.getByTestId('product-sort-container');
  }

  // Navigate to inventory page
  async goto() {
    await this.page.goto('/inventory.html');
  }

  // Sort products
  async sortProducts(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  // Reusable product locator
  productCard(productName: string): Locator {
    return this.inventoryItems.filter({
      hasText: productName,
    });
  }

  // Add a product to cart
  async addProductToCart(productName: string) {
    const product = this.productCard(productName);

    await product.getByRole('button', {
      name: 'Add to cart',
    }).click();
  }
}
