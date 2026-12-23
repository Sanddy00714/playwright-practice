import { test, expect } from "@playwright/test";

test.use({ baseURL: "https://the-internet.herokuapp.com" });

test("1. checkboxes: check and uncheck", async ({ page }) => {
  await page.goto("/checkboxes");

  const box1 = page.getByRole("checkbox").nth(0); // starts unchecked
  const box2 = page.getByRole("checkbox").nth(1); // starts checked

  await box1.check();// no labels on these checkboxes, so nth() is the only option.

  await expect(box1).toBeChecked();

  await box2.uncheck();// no labels on these checkboxes, so nth() is the only option.

  await expect(box2).not.toBeChecked();
});

test("2. dropdown: select options", async ({ page }) => {
  await page.goto("/dropdown");

  const dropdown = page.getByRole("combobox");

  await dropdown.selectOption({label: "Option 1"});
  await expect(dropdown).toHaveValue("1");

  await dropdown.selectOption({label: "Option 2"});
  await expect(dropdown).toHaveValue("2");
});

test("3. input fields: type", async ({ page }) => {
  await page.goto("/inputs");

  const inputField = page.getByRole("spinbutton");

  await inputField.fill("42");
    await expect(inputField).toHaveValue("42");

  await inputField.press("ArrowUp");
  await expect(inputField).toHaveValue("43");
});

// Enter is not tested: the input is inside a <form>, so pressing Enter
// submits the form and reloads the page, which clears #result.
test("4. key presses are reported", async ({ page }) => {
  await page.goto("/key_presses");

  const inputField = page.getByRole("textbox");
  const result = page.locator("#result");

  await inputField.press("Escape");
  await expect(result).toHaveText("You entered: ESCAPE");

  await inputField.press("Tab");
  await expect(result).toHaveText("You entered: TAB");

  await inputField.press("a");
  await expect(result).toHaveText("You entered: A");
});

test("5. Hover - display username", async ({ page }) => {
  await page.goto("/hovers");

  // Locate first avatar using its alt text
  const firstAvatar = page.getByRole("img", { name: "User Avatar" }).first();

  // Locate username
  const username = page.getByText("name: user1");

  // Verify username is initially hidden
  await expect(username).not.toBeVisible();

  // Hover over first avatar
  await firstAvatar.hover();

  // Verify username becomes visible
  await expect(username).toBeVisible();
});
