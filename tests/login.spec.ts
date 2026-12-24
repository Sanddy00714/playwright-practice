
import { test, expect } from "../src/fixtures";
import users from "../src/data/users.json";
import loginCases from "../src/data/login-cases.json";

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

  // Data-driven negative login tests
  for (const loginCase of loginCases) {

    test(`login fails: ${loginCase.case}`, async ({ loginPage }) => {

      await loginPage.login(
        loginCase.username,
        loginCase.password
      );

      await expect(loginPage.errorMessage).toBeVisible();

      await expect(loginPage.errorMessage)
        .toContainText(loginCase.error);

    });
  }

  test("user can log out", async ({ loginPage, inventoryPage }) => {
    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    await inventoryPage.header.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });

});
