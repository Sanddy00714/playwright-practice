import { Page, Locator } from "@playwright/test";
import { Header } from "../components/header";

export class InventoryPage {
  readonly page: Page;
  readonly header: Header;
  readonly inventoryItems: Locator;
  readonly itemNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new Header(page);
    this.inventoryItems = page.locator(".inventory_item");
    this.itemNames = page.locator(".inventory_item_name");
  }

  async goto() {
    await this.page.goto("/inventory.html");
  }

  async sortProducts(option: string) {
    await this.page.locator('[data-test="product-sort-container"]').selectOption(option);
  }

  async addProductToCart(name: string) {
    const product = this.inventoryItems.filter({
      has: this.page.getByText(name, { exact: true }),
    });

    await product.getByRole("button", { name: "Add to cart" }).click();
  }

  // ADD THIS NEW METHOD BELOW addProductToCart()
  async addProductsToCart(names: string[]) {
    for (const name of names) {
      await this.addProductToCart(name);
    }
  }
}