import { test, expect } from "../src/fixtures";
import checkout from "../src/data/checkout.json";
import products from "../src/data/products.json";

test.use({
  storageState: "playwright/.auth/user.json",
});

test.describe("Checkout", () => {
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goto();

    await inventoryPage.addProductToCart(products.onesie.name);

    await inventoryPage.header.openCart();

    await cartPage.checkoutButton.click();
  });

  test("empty form shows an error", async ({ checkoutPage }) => {
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage).toContainText(
      checkout.errors.firstNameRequired
    );
  });

  test("missing postal code shows an error", async ({ checkoutPage }) => {
    await checkoutPage.fillInfo(
      checkout.customer.firstName,
      checkout.customer.lastName,
      ""
    );

    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage).toContainText(
      checkout.errors.postalCodeRequired
    );
  });

  test(
    "full checkout completes",
    { tag: "@smoke" },
    async ({ checkoutPage }) => {
      await checkoutPage.fillInfo(
        checkout.customer.firstName,
        checkout.customer.lastName,
        checkout.customer.postalCode
      );

      await checkoutPage.continue();

      await expect(checkoutPage.page).toHaveURL(
        /checkout-step-two\.html/
      );

      await expect(checkoutPage.finishButton).toBeVisible();

      // Expected totals remain unchanged for now
      await expect.soft(checkoutPage.itemTotal).toHaveText(
        "Item total: $7.99"
      );

      await expect.soft(checkoutPage.tax).toHaveText(
        "Tax: $0.64"
      );

      await expect.soft(checkoutPage.grandTotal).toHaveText(
        "Total: $8.63"
      );

      await checkoutPage.finish();

      await expect(checkoutPage.completeHeader).toHaveText(
        "Thank you for your order!"
      );

      await checkoutPage.backHome();

      await expect(checkoutPage.page).toHaveURL(/inventory\.html/);

      await expect(checkoutPage.header.cartBadge).toHaveCount(0);
    }
  );
});
