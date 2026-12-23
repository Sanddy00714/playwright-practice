import { test, expect } from '../src/fixtures';


test.use({
  storageState: 'playwright/.auth/user.json',
});


test.describe('Inventory', () => {

    
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('shows 6 products', async ({ inventoryPage }) => {
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('sorts products from low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts('lohi');

    await expect(inventoryPage.itemNames.first())
      .toHaveText('Sauce Labs Onesie');
  });

  test('adding a product updates cart badge',{tag: '@smoke'}, async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

});