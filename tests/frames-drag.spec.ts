import { test, expect } from "@playwright/test";

test.use({ baseURL: "https://the-internet.herokuapp.com" });

test("1. nested frames: read the middle frame", async ({ page }) => {
  await page.goto("/nested_frames");

  const topFrame = page.frameLocator('frame[name="frame-top"]'); // step into the top frame
  const middle = topFrame.frameLocator('frame[name="frame-middle"]'); // then into the middle one inside it

  await expect(middle.locator("body")).toHaveText("MIDDLE");
});

test("2. nested frames: read the left frame", async ({ page }) => {
  await page.goto("/nested_frames");

  const topFrame = page.frameLocator('frame[name = "frame-top"]');
  const Left = topFrame.frameLocator('frame[name = "frame-left"]');

  await expect(Left.locator("body")).toHaveText("LEFT");
});

test("3. nested frames: read the buttom frame", async ({ page }) => {
  await page.goto("/nested_frames");

  const buttom = page.frameLocator('frame[name = "frame-bottom"]');
  await expect(buttom.locator("body")).toHaveText("BOTTOM");
});

test("4. iframe: read the content of the iframe", async ({ page }) => {
  await page.goto("/iframe");

  const iframe = page.frameLocator("#mce_0_ifr");
  await expect(iframe.locator("body")).toHaveText("Your content goes here.");
});

test("5. Drag and drop: swap A and B", async ({ page }) => {
  await page.goto("/drag_and_drop");

  const columnA = page.locator("#column-a");
  const columnB = page.locator("#column-b");

  await columnA.dragTo(columnB);

  await expect(columnA.locator("header")).toHaveText("B");
});

test("6. Drag and drop: swap back", async ({ page }) => {
  await page.goto("/drag_and_drop");

  const columnA = page.locator("#column-a");
  const columnB = page.locator("#column-b");

  // First swap
  await columnA.dragTo(columnB);
  await expect(columnA.locator("header")).toHaveText("B");

  // Swap back
  await columnA.dragTo(columnB);
  await expect(columnA.locator("header")).toHaveText("A");
});

test("7. Horizontal slider", async ({ page }) => {
  await page.goto("/horizontal_slider");

  const slider = page.getByRole("slider");

  await slider.click();

  await slider.press("ArrowRight");
  await slider.press("ArrowRight");

  await expect(page.locator("#range")).toHaveText("3.5");
});
