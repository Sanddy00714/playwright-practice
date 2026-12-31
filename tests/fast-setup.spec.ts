
import { test, expect } from '../src/fixtures';

// Reuse the authenticated browser session
test.use({
  storageState: 'playwright/.auth/user.json',
});

test.describe('Fast Cart Setup', () => {

  test('should open cart with Backpack and Bike Light without clicking', async ({
    page,
    cartPage,
  }) => {

    // Step 1: Prepare cart data before the application loads
    await page.addInitScript(() => {

      localStorage.setItem(
        'cart-contents',
        JSON.stringify(['4', '0'])
      );

    });

    // Step 2: Navigate directly to cart
    await cartPage.goto();

    // Step 3: Verify both products are already in the cart
    await expect(
      page.getByText('Sauce Labs Backpack', { exact: true })
    ).toBeVisible();

    await expect(
      page.getByText('Sauce Labs Bike Light', { exact: true })
    ).toBeVisible();

    // Step 4: Verify cart badge shows two items
    await expect(
      page.locator('.shopping_cart_badge')
    ).toHaveText('2');

  });

});
