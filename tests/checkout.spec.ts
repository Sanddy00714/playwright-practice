
import { test, expect } from '../src/fixtures';

test.use({
  storageState: 'playwright/.auth/user.json',
});

test.describe('Checkout', () => {

  test.beforeEach(async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.goto();

    await inventoryPage.addProductToCart('Sauce Labs Onesie');

    await inventoryPage.header.openCart();

    await cartPage.checkoutButton.click();
  });

  test('empty form shows an error', async ({
    checkoutPage,
  }) => {
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage)
      .toContainText('First Name is required');
  });

  test('missing postal code shows an error', async ({
    checkoutPage,
  }) => {
    await checkoutPage.firstNameInput.fill('Sandeep');

    await checkoutPage.lastNameInput.fill('Bhatta');

    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage)
      .toContainText('Postal Code is required');
  });

  test('full checkout completes', {
    tag: '@smoke',
  }, async ({
    checkoutPage,
  }) => {

    await checkoutPage.fillInfo(
      'Sandeep',
      'Bhatta',
      '44700'
    );

    await checkoutPage.continue();

    // Soft assertions for checkout totals
    await expect.soft(checkoutPage.itemTotal)
      .toHaveText('Item total: $7.99');

    await expect.soft(checkoutPage.tax)
      .toHaveText('Tax: $0.64');

    await expect.soft(checkoutPage.grandTotal)
      .toHaveText('Total: $8.63');

    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader)
      .toHaveText('Thank you for your order!');

    await checkoutPage.backHome();

    await expect(checkoutPage.page)
      .toHaveURL(/inventory\.html/);

    await expect(checkoutPage.header.cartBadge)
      .toHaveCount(0);
  });

});
