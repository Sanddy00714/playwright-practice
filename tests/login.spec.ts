import { test, expect } from "../src/fixtures";
import users from "../src/data/users.json";

test.describe("Login", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test("valid user can login", { tag: "@smoke" }, async ({ loginPage }) => {
    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    await expect(loginPage.page).toHaveURL(/inventory\.html/);
  });

  test("locked-out user sees error", async ({ loginPage }) => {
    await loginPage.login(
      users.lockedOut.username,
      users.lockedOut.password
    );

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText("locked out");
  });

  test("wrong password shows error", async ({ loginPage }) => {
    await loginPage.login(
      users.wrongPassword.username,
      users.wrongPassword.password
    );

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText("do not match");
  });

  test("user can log out", async ({ loginPage, inventoryPage }) => {
    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    await inventoryPage.header.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });
});
