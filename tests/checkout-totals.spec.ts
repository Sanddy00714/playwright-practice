import { test, expect } from "../src/fixtures";
import products from "../src/data/products.json";
import checkout from "../src/data/checkout.json";
import { calculateTax, formatPrice } from "../src/utils/price";

test.use({
  storageState: "playwright/.auth/user.json",
});

const carts = [
  [products.onesie],
  [products.bikeLight],
  [products.backpack],
  [products.backpack, products.bikeLight],
];

for (const cart of carts) {
  const names = cart.map((product) => product.name);
  const subtotal = cart.reduce((sum, product) => sum + product.price, 0);

  test(`checkout totals: ${names.join(" + ")}`, async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const tax = calculateTax(subtotal);
    const total = subtotal + tax;

    await inventoryPage.goto();
    await inventoryPage.addProductsToCart(names);
    await inventoryPage.header.openCart();
    await cartPage.checkoutButton.click();
    await checkoutPage.fillInfo(checkout.customer);
    await checkoutPage.continue();

    await expect
      .soft(checkoutPage.itemTotal)
      .toHaveText(`Item total: ${formatPrice(subtotal)}`);
    await expect.soft(checkoutPage.tax).toHaveText(`Tax: ${formatPrice(tax)}`);
    await expect
      .soft(checkoutPage.grandTotal)
      .toHaveText(`Total: ${formatPrice(total)}`);
  });
}