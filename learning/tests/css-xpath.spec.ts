import { test, expect } from "@playwright/test";

// REFLECTION
// 1. I used CSS (#table1 tbody tr) because a stable ID makes selecting rows reliable.
// 2. I used relative XPath because I needed to find Bach's email based on his last name.
// 3. I used relative XPath because I needed to find Doe's Due value based on his last name.
// 4. I used CSS (#checkboxes input) because the stable ID identifies the checkbox container.
// 5. I used getByRole to click Add Element and CSS (#elements button) to count Delete buttons.
// 6. I used CSS (#about_sidebar_link) because it uniquely identifies the About link.
//
// Could getBy... have worked instead?
// Yes. Test 6 could use getByRole('link', { name: 'About' }).

// TESTS 1–5: THE INTERNET

test.describe("The Internet - CSS and XPath", () => {
  test.use({
    baseURL: "https://the-internet.herokuapp.com",
  });

  // Test 1: Table has 4 data rows
  test("1. table has 4 data rows", async ({ page }) => {
    await page.goto("/tables");

    // Robust CSS: anchor on the table's ID
    const rows = page.locator("#table1 tbody tr");

    await expect(rows).toHaveCount(4);
  });

  // Test 2: Bach's email is shown in his row

  test("2. Bach's email is shown in his row", async ({ page }) => {
    await page.goto("/tables");

    // First anchor on Example 1 table
    const table = page.locator("#table1");

    // Find Bach's row
    const bachRow = table.getByRole("row").filter({
      has: page.getByRole("cell", {
        name: "Bach",
        exact: true,
      }),
    });

    // Check the Email column (index 2)
    await expect(bachRow.getByRole("cell").nth(2)).toHaveText(
      "fbach@yahoo.com",
    );
  });

  // I prefer filter() because it identifies the row by its content,
  // making the test easier to maintain when table positions change.

  // Test 3: Doe's amount due is $100.00
  test("3. Doe's amount due is $100.00", async ({ page }) => {
    await page.goto("/tables");

    // Robust XPath: find Doe, then move 3 columns right to Due
    const due = page.locator(
      "xpath=//table[@id='table1']//td[text()='Doe']/following-sibling::td[3]",
    );

    await expect(due).toHaveText("$100.00");
  });

  // Test 4: Second checkbox starts checked, first does not
  test("4. second checkbox starts checked, first does not", async ({
    page,
  }) => {
    await page.goto("/checkboxes");

    // Robust CSS: use the stable container ID
    const checkboxes = page.locator("#checkboxes input");

    await expect(checkboxes.first()).not.toBeChecked();
    await expect(checkboxes.last()).toBeChecked();

    // Extra: click first checkbox and verify it is checked
    await checkboxes.first().click();

    await expect(checkboxes.first()).toBeChecked();
  });

  // Test 5: Adding three elements creates three Delete buttons
  test("5. adding three elements creates three delete buttons", async ({
    page,
  }) => {
    await page.goto("/add_remove_elements/");

    // Use accessible role instead of a fragile CSS class
    const addButton = page.getByRole("button", {
      name: "Add Element",
    });

    await addButton.click();
    await addButton.click();
    await addButton.click();

    // Robust CSS: anchor on the elements container
    const deleteButtons = page.locator("#elements button");

    await expect(deleteButtons).toHaveCount(3);

    // Extra: click one Delete button and verify two remain
    await deleteButtons.first().click();

    await expect(deleteButtons).toHaveCount(2);
  });
});

// TEST 6: SAUCE DEMO

test.describe("Sauce Demo", () => {
  test("6. About link points to the Sauce Labs website", async ({ page }) => {
    await page.goto("/");

    // Log in using stable data-test attributes
    await page.locator('[data-test="username"]').fill("standard_user");

    await page.locator('[data-test="password"]').fill("secret_sauce");

    await page.locator('[data-test="login-button"]').click();

    // Open menu using the menu button's ID
    await page.locator("#react-burger-menu-btn").click();

    // Locate About using its stable ID
    const aboutLink = page.locator("#about_sidebar_link");

    await expect(aboutLink).toHaveAttribute("href", "https://saucelabs.com/");
  });
});
