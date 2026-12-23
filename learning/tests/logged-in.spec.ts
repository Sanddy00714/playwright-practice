
import { test, expect, type Locator, type Page } from "@playwright/test";

// Reusable product card locator
function productCard(page: Page, name: string): Locator {
  return page.getByTestId("inventory-item").filter({
    hasText: name,
  });
}

test.use({ storageState: "playwright/.auth/user.json" });

test.beforeEach(async ({ page }) => {
  await page.goto("/inventory.html");
});

// Test 1: Opens straight on the products page
test("1. opens straight on the products page", async ({ page }) => {
  await expect(page.getByTestId("title")).toHaveText("Products");
});

// Test 2: Product count and empty cart
test("2. product count and empty cart", async ({ page }) => {
  const products = page.getByTestId("inventory-item");

  await expect(products).toHaveCount(6);
  await expect(page.getByTestId("shopping-cart-badge")).toHaveCount(0);
});

// Test 3: Button changes after adding
test("3. button changes after adding", async ({ page }) => {
  const backpack = productCard(page, "Sauce Labs Backpack");

  await backpack.getByRole("button", {
    name: "Add to cart",
  }).click();

  await expect(
    backpack.getByRole("button", { name: "Remove" })
  ).toBeVisible();

  await expect(
    backpack.getByRole("button", { name: "Add to cart" })
  ).toHaveCount(0);
});

// Test 4: Add Backpack and verify cart badge
test("4. add backpack and verify cart badge", async ({ page }) => {
  const backpack = productCard(page, "Sauce Labs Backpack");

  await backpack.getByRole("button", {
    name: "Add to cart",
  }).click();

  await expect(
    page.getByTestId("shopping-cart-badge")
  ).toHaveText("1");
});

// Test 5: Verify cart is empty in a fresh test
test("5. cart should be empty", async ({ page }) => {
  await expect(
    page.getByTestId("shopping-cart-badge")
  ).toHaveCount(0);
});
