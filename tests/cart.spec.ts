
import { test, expect } from '../src/fixtures';

test.use({
  storageState: 'playwright/.auth/user.json',
});

test.describe('Cart', () => {

  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();

    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');

    await inventoryPage.header.openCart();
  });

  test('removing an item updates the cart', async ({
    cartPage,
  }) => {
    await cartPage.remove('Sauce Labs Bike Light');

    await expect(cartPage.cartItems).toHaveCount(1);

    await expect(cartPage.itemNames).toHaveText([
      'Sauce Labs Backpack',
    ]);

    await expect(cartPage.header.cartBadge).toHaveText('1');
  });

  test('continue shopping returns to products page', async ({
    cartPage,
  }) => {
    await cartPage.continueShoppingButton.click();

    await expect(cartPage.page).toHaveURL(/inventory\.html/);
  });

});
