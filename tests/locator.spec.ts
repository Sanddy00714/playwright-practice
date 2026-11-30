import { test, expect } from "@playwright/test";

// ==========================================
// 1–2: Sauce Demo Login
// ==========================================

test.describe("Sauce Demo login locators", () => {
  test.use({ baseURL: "https://www.saucedemo.com" });

  test("login button found by role", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  });

  test("username field found by placeholder", async ({ page }) => {
    await page.goto("/");

    const username = page.getByPlaceholder("Username");

    await username.fill("standard_user");

    await expect(username).toHaveValue("standard_user");
  });
});

// ==========================================
// 3–4: The Internet Login
// ==========================================

test.describe("The Internet login locators", () => {
  test.use({ baseURL: "https://the-internet.herokuapp.com" });

  test("username field found by label", async ({ page }) => {
    await page.goto("/login");

    const username = page.getByLabel("Username");

    await username.fill("tomsmith");

    await expect(username).toHaveValue("tomsmith");
  });

  test("page heading found by role", async ({ page }) => {
    await page.goto("/login");

    await expect(
      page.getByRole("heading", { name: /Login Page/i }),
    ).toBeVisible();
  });
});

// ==========================================
// 5–7: Sauce Demo Inventory
// ==========================================

test.describe("Sauce Demo inventory locators", () => {
  test.use({ baseURL: "https://www.saucedemo.com" });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");

    await page.getByPlaceholder("Username").fill("standard_user");

    await page.getByPlaceholder("Password").fill("secret_sauce");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page).toHaveURL(/inventory/);
  });

  test("product found by text", async ({ page }) => {
    await expect(page.getByText("Sauce Labs Onesie")).toBeVisible();
  });

  test("cart link found by test id", async ({ page }) => {
    await expect(page.getByTestId("shopping-cart-link")).toBeVisible();
  });
  test("logout link found by role", async ({ page }) => {
    await page.getByRole("button", { name: "Open Menu" }).click();

    await page.waitForTimeout(1000);

    await expect(
      page.getByTestId('logout-sidebar-link')
    ).toBeVisible();
  });
});
