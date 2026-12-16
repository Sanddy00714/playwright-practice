import {
  test as base,
  expect,
  type Locator,
  type Page,
} from "@playwright/test";

type MyFixtures = {
  loggedInPage: Page;
  productCard: (name: string) => Locator;
};

export const test = base.extend<MyFixtures>({
  loggedInPage: async ({ page }, use) => {
    await page.goto("/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.getByTestId("title")).toHaveText("Products");

    await use(page);

    console.log("loggedInPage: test finished");
  },

  productCard: async ({ page }, use) => {
    await use((name: string) =>
      page.getByTestId("inventory-item").filter({ hasText: name }),
    );
  },
});

export { expect };
