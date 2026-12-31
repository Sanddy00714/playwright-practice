import { test, expect } from "@playwright/test";

    test.describe("API Mocking", () => {
      // Test 1: Mock fruits
      test("should display mocked fruits", async ({ page }) => {
        await page.route("**/api/v1/fruits", async (route) => {
          await route.fulfill({
            status: 200,
            json: [
              { name: "Strawberry", id: 21 },
              { name: "Mango", id: 22 },
            ],
          });
        });

        await page.goto("https://demo.playwright.dev/api-mocking");

        await expect(page.getByText("Strawberry")).toBeVisible();
        await expect(page.getByText("Mango")).toBeVisible();
      });

      // Test 2: Empty response
      test("should handle empty fruits list", async ({ page }) => {
        await page.route("**/api/v1/fruits", async (route) => {
          await route.fulfill({
            status: 200,
            json: [],
          });
        });

        await page.goto("https://demo.playwright.dev/api-mocking");

        await expect(page.getByText("Strawberry")).not.toBeVisible();
        await expect(page.getByText("Mango")).not.toBeVisible();
      });

      // Test 3: Server error
      test("should handle server error", async ({ page }) => {
        await page.route("**/api/v1/fruits", async (route) => {
          await route.fulfill({
            status: 500,
            body: "Server error",
          });
        });

        await page.goto("https://demo.playwright.dev/api-mocking");

        // Replace with the actual error message you observed.
        await expect(page.getByText("LOADING...")).toBeVisible();
      });
    });

    test("should add custom fruit to real API response", async ({ page }) => {
      await page.route("**/api/v1/fruits", async (route) => {
        // Get the actual API response
        const response = await route.fetch();

        // Convert response into JSON
        const json = await response.json();

        // Add our own fruit
        json.push({
          name: "Sandeep Fruit",
          id: 100,
        });

        // Return modified response
        await route.fulfill({
          response,
          json,
        });
      });

      await page.goto("https://demo.playwright.dev/api-mocking");

      // Verify our custom fruit
      await expect(page.getByText("Sandeep Fruit")).toBeVisible();
});

