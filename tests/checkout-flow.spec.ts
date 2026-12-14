import { test, expect, type Page, type Locator } from "@playwright/test";

function productCard(page: Page, name: string): Locator {
  return page.getByTestId("inventory-item").filter({ hasText: name });
}

test("user can buy two products", {tag: '@smoke'}, async ({ page }) => {
  await test.step("Login", async () => {
    await page.goto("/");

    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.getByTestId("title")).toHaveText("Products");
  });

  await test.step("Add products", async () => {
    await productCard(page, "Sauce Labs Backpack")
      .getByRole("button", { name: "Add to cart" })
      .click();

    await productCard(page, "Sauce Labs Bike Light")
      .getByRole("button", { name: "Add to cart" })
      .click();

    await expect(page.getByTestId("shopping-cart-badge")).toHaveText("2");
  });

  await test.step("Cart", async () => {
    await page.getByTestId("shopping-cart-link").click();

    await expect(page.getByTestId("inventory-item")).toHaveCount(2);
    await expect(page.getByTestId("inventory-item-name")).toHaveText([
      "Sauce Labs Backpack",
      "Sauce Labs Bike Light",
    ]); // ← new

    await page.getByRole("button", { name: "Checkout" }).click();
  });
  await test.step("Checkout info", async () => {
    await page.getByPlaceholder("First Name").fill("Sandeep");
    await page.getByPlaceholder("Last Name").fill("Bhatta");
    await page.getByPlaceholder("Zip/Postal Code").fill("44600");

    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByText("Checkout: Overview")).toBeVisible();
  });

  await test.step("Overview", async () => {
    await expect(page.getByTestId("subtotal-label")).toHaveText(
      "Item total: $39.98",
    );
  });

  await test.step("Finish", async () => {
    await page.getByRole("button", { name: "Finish" }).click();

    await expect(page.getByText("Thank you for your order!")).toBeVisible();
  });
});
