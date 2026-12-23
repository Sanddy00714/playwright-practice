import { test, expect } from "../src/fixtures";

test.describe("Login", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test("valid user can login", { tag: "@smoke" }, async ({ loginPage }) => {
    await loginPage.login("standard_user", "secret_sauce");

    await expect(loginPage.page).toHaveURL(/inventory\.html/);
  });

  test("locked-out user sees error", async ({ loginPage }) => {
    await loginPage.login("locked_out_user", "secret_sauce");

    await expect(loginPage.errorMessage).toBeVisible();

    await expect(loginPage.errorMessage).toContainText("locked out");
  });

  test("wrong password shows error", async ({ loginPage }) => {
    await loginPage.login("standard_user", "wrong_password");

    await expect(loginPage.errorMessage).toBeVisible();

    await expect(loginPage.errorMessage).toContainText("do not match");
  });

  test("user can log out", async ({ loginPage, inventoryPage }) => {
    await loginPage.login("standard_user", "secret_sauce");

    await inventoryPage.header.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });
});
