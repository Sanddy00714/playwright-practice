import { test as setup, expect } from "@playwright/test";
import { LoginPage } from "../src/pages/login-page";
import users from "../src/data/users.json";

setup("authenticate", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(
    users.standard.username,
    users.standard.password
  );

  await expect(page).toHaveURL(/inventory.html/);

  await page.context().storageState({
    path: "playwright/.auth/user.json",
  });
});