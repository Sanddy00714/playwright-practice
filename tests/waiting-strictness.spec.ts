import { test, expect } from "@playwright/test";

// The Internet: Tests 1–4
test.use({ baseURL: "https://the-internet.herokuapp.com" });

test.describe("Auto-waiting", () => {
  test("1. hidden element appears after loading", async ({ page }) => {
    await page.goto("/dynamic_loading/1");

    // Hello World exists in the DOM but is initially hidden.
    await page.getByRole("button", { name: "Start" }).click();

    await expect(page.getByText("Hello World!")).toBeVisible({
      timeout: 10000,
    }); // added timeout to avoid flaky test 
  });

  test("2. new element is rendered after loading", async ({ page }) => {
    await page.goto("/dynamic_loading/2");

    // Hello World does not exist in the DOM before clicking Start.
    await page.getByRole("button", { name: "Start" }).click();

    await expect(page.getByText("Hello World!")).toBeVisible({
      timeout: 10000,
    });// added timeout to avoid flaky test
  });

  test("3. input becomes enabled", async ({ page }) => {
    await page.goto("/dynamic_controls");

    const input = page.locator("#input-example input");

    await page.getByRole("button", { name: "Enable" }).click();

    await expect(input).toBeEnabled();
    await expect(page.locator("#message")).toHaveText("It's enabled!");
  });

  test("4. checkbox is removed", async ({ page }) => {
    await page.goto("/dynamic_controls");

    const checkbox = page.locator("#checkbox");

    await page.getByRole("button", { name: "Remove" }).click();

    await expect(checkbox).toBeHidden();
    await expect(page.locator("#message")).toHaveText("It's gone!");
  });
});

// Sauce Demo: Tests 5–6
test.describe("Strictness", () => {
  test.use({ baseURL: "https://www.saucedemo.com" });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");

    await page.getByPlaceholder("Username").fill("standard_user");

    await page.getByPlaceholder("Password").fill("secret_sauce");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page).toHaveURL(/inventory/);
  });

  test("5. strict mode: narrowing to one Add to cart button", async ({
    page,
  }) => {
    // Temporarily try this locator:
    // await page.getByRole('button', { name: 'Add to cart' }).click();

    // It fails because multiple buttons match.
    // The error lists 6 matching elements, one for each product.
    // Each match is shown with its product-specific button locator.

    // Fix: Narrow the locator to the Backpack product container.
    const backpack = page
      .getByTestId("inventory-item")
      .filter({ hasText: "Sauce Labs Backpack" });
    await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");

    await backpack.getByRole("button", { name: "Add to cart" }).click();

    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  });

  test("6. isVisible does not wait", async ({ page }) => {
    const backpack = page
      .locator(".inventory_item")
      .filter({ hasText: "Sauce Labs Backpack" });

    await backpack.getByRole("button", { name: "Add to cart" }).click();

    const badge = page.locator(".shopping_cart_badge");

    // isVisible() checks immediately and returns a boolean.
    // Risk: it can fail if the badge has not appeared yet.
    expect(await badge.isVisible()).toBe(true);

    // toBeVisible() automatically retries until the element is visible
    // or the assertion timeout is reached.
    await expect(badge).toBeVisible();
});
});
