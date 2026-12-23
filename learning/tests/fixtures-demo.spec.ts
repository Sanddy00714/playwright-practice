import { test, expect } from "./fixtures";

test("1. starts logged in", async ({ loggedInPage }) => {
  await expect(loggedInPage.getByTestId("inventory-item")).toHaveCount(6);
});

test("2. add backpack with the productCard fixture", async ({
  loggedInPage,
  productCard,
}) => {
  await productCard("Sauce Labs Backpack")
    .getByRole("button", { name: "Add to cart" })
    .click();

  await expect(loggedInPage.getByTestId("shopping-cart-badge")).toHaveText("1");
});
