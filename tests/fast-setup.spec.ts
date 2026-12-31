import { test, expect } from "../src/fixtures";
import products from "../src/data/products.json";

test.use({
  storageState: "playwright/.auth/user.json",
});

test.describe("Fast Cart Setup", () => {
  test("should open cart with Backpack and Bike Light", async ({
    cartPage,
  }) => {
    await cartPage.goto();

    await expect(cartPage.itemNames).toHaveText([
      products.backpack.name,
      products.bikeLight.name,
    ]);

    await expect(cartPage.header.cartBadge).toHaveText("2");
  });
});