import { test, expect } from "../src/fixtures";
import products from "../src/data/products.json";

test.use({
  storageState: "playwright/.auth/user.json",
});

test.describe("Cart", () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test("adding backpack displays it in cart", async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addProductToCart(products.backpack.name);

    await inventoryPage.header.openCart();

    await expect(cartPage.itemNames).toHaveText([
      products.backpack.name,
    ]);
  });

  test("adding two products displays both in cart", async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.addProductToCart(products.bikeLight.name);

    await inventoryPage.header.openCart();

    await expect(cartPage.itemNames).toHaveText([
      products.backpack.name,
      products.bikeLight.name,
    ]);
  });

  test("removing a product updates cart", async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.addProductToCart(products.backpack.name);

    await inventoryPage.header.openCart();

    await expect(cartPage.itemNames).toHaveText([
      products.backpack.name,
    ]);

    await page.getByRole("button", { name: "Remove" }).click();

    await expect(cartPage.itemNames).toHaveCount(0);
  });
});
