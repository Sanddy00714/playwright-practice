import { test, expect } from "@playwright/test";

test.use({ baseURL: "https://the-internet.herokuapp.com" });

test("1. JS Alerts", async ({ page }) => {
  await page.goto("/javascript_alerts");

  let message = "";
  page.once("dialog", async (dialog) => {
    message = dialog.message();
    await dialog.accept();
  });

  await page.getByRole("button", { name: "Click for JS Alert" }).click();

  expect(message).toBe("I am a JS Alert");
  await expect(page.locator("#result")).toHaveText(
    "You successfully clicked an alert",
  );
});

test("2a. Accept JS Confirm", async ({ page }) => {
  await page.goto("/javascript_alerts");

  let message = "";
  page.once("dialog", async (dialog) => {
    message = dialog.message();
    await dialog.accept();
  });

  await page
    .getByRole("button", {
      name: "Click for JS Confirm",
    })
    .click();

  expect(message).toBe("I am a JS Confirm");

  await expect(page.locator("#result")).toHaveText("You clicked: Ok");
});

test("2b. Dismiss JS Confirm", async ({ page }) => {
  await page.goto("/javascript_alerts");

  let message = "";
  page.once("dialog", async (dialog) => {
    message = dialog.message();
    await dialog.dismiss();
  });

  await page
    .getByRole("button", {
      name: "Click for JS Confirm",
    })
    .click();

  expect(message).toBe("I am a JS Confirm");
  await expect(page.locator("#result")).toHaveText("You clicked: Cancel");
});

test("3. JS Prompt", async ({ page }) => {
  await page.goto("/javascript_alerts");

  let message = "";
  page.once("dialog", async (dialog) => {
    message = dialog.message();
    await dialog.accept("hello");
  });

  await page
    .getByRole("button", {
      name: "Click for JS Prompt",
    })
    .click();

  expect(message).toBe("I am a JS prompt");
  await expect(page.locator("#result")).toHaveText("You entered: hello");
});

test("4. File Upload", async ({ page }) => {
  await page.goto("/upload");

  // Using ID because the file input has no accessible label.
await page.locator("#file-upload").setInputFiles("learning/tests/fixtures/sample.txt");
  await page.getByRole("button", { name: "Upload" }).click();

  await expect(
    page.getByRole("heading", {
      name: "File Uploaded!",
    }),
  ).toBeVisible();

  await expect(page.locator("#uploaded-files")).toHaveText("sample.txt");
});

test("5. New Tab", async ({ page }) => {
  await page.goto("/windows");

  // 1. Start listening for a new tab
  const pagePromise = page.context().waitForEvent("page");

  // 2. Click the link that opens a new tab
  await page.getByRole("link", { name: "Click Here" }).click();

  // 3. Get the newly opened tab
  const newPage = await pagePromise;

  // 4. Verify the new tab heading
  await expect(
    newPage.getByRole("heading", {
      name: "New Window",
    }),
  ).toBeVisible();

  // 5. Verify the original tab remains unchanged
  await expect(
    page.getByRole("heading", {
      name: "Opening a new window",
    }),
  ).toBeVisible();
});
