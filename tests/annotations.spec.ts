import { test, expect } from "@playwright/test";

test.describe("Playwright Annotations - Sauce Demo", () => {
  // Task 2: test.slow()

  test("performance glitch user login", async ({ page }) => {
    test.slow();

    await page.goto("/");

    await page.getByPlaceholder("Username").fill("performance_glitch_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.getByTestId("title")).toHaveText("Products", {
      timeout: 30000,
    });
  });

  // Task 3: test.fail()
  test.fail("problem_user shows correct backpack image", async ({ page }) => {
    await page.goto("/");

    await page.getByPlaceholder("Username").fill("problem_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");

    await page.getByRole("button", { name: "Login" }).click();

    const backpack = page
      .getByTestId("inventory-item")
      .filter({ hasText: "Sauce Labs Backpack" });

    await expect(
      backpack.getByRole("img", { name: "Sauce Labs Backpack" }),
    ).toHaveAttribute("src", /backpack/);
  });

  // Task 4: test.skip()
  test("drag and drop works", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "only checked on Chromium for now");

    await page.goto("https://the-internet.herokuapp.com/drag_and_drop");

    const boxA = page.locator("#column-a");
    const boxB = page.locator("#column-b");

    await boxA.dragTo(boxB);

    await expect(boxA.locator("header")).toHaveText("B");

    await boxA.dragTo(boxB);

    await expect(boxA.locator("header")).toHaveText("A");
  });
});
