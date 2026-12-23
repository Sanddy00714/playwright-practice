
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

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async sortProducts(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  productCard(name: string): Locator {
    return this.inventoryItems.filter({
      hasText: name,
    });
  }

  async addProductToCart(name: string) {
    const product = this.productCard(name);

    await product.getByRole('button', {
      name: 'Add to cart',
    }).click();
  }
}
