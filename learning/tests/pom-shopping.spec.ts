
import { test, expect } from './fixtures';

test('complete shopping and checkout flow', async ({
  loggedInPage,
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {

  await test.step('1. Verify inventory page', async () => {
    await expect(loggedInPage).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  await test.step('2. Sort products by price', async () => {
    await inventoryPage.sortBy('Price (low to high)');

    await expect(inventoryPage.itemNames.first())
      .toHaveText('Sauce Labs Onesie');
  });

  await test.step('3. Add two products to cart', async () => {
    await inventoryPage.addToCart('Sauce Labs Onesie');
    await inventoryPage.addToCart('Sauce Labs Bike Light');

    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  await test.step('4. Remove Bike Light from cart', async () => {
    await inventoryPage.cartLink.click();

    await expect(cartPage.items).toHaveCount(2);

    await cartPage.remove('Sauce Labs Bike Light');

    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames)
      .toHaveText(['Sauce Labs Onesie']);

    await expect(
      cartPage.items.filter({ hasText: 'Sauce Labs Bike Light' })
    ).toHaveCount(0);

    await expect(inventoryPage.cartBadge).toHaveText('1');

    await cartPage.checkoutButton.click();
  });

  await test.step('5. Verify empty checkout form validation', async () => {
    await checkoutPage.continueButton.click();

    await expect(checkoutPage.error)
      .toContainText('First Name is required');
  });

  await test.step('6. Fill checkout information', async () => {
    await checkoutPage.fillInfo('Sandeep', 'Bhatta', '44600');

    await expect(loggedInPage)
      .toHaveURL(/checkout-step-two\.html/);
  });

  await test.step('7. Verify totals and complete order', async () => {
    await expect.soft(checkoutPage.itemTotal)
      .toHaveText('Item total: $7.99');

    await expect.soft(checkoutPage.tax)
      .toHaveText('Tax: $0.64');

    await expect.soft(checkoutPage.total)
      .toHaveText('Total: $8.63');

    await checkoutPage.finishButton.click();

    await expect(checkoutPage.completeHeader)
      .toHaveText('Thank you for your order!');
  });

  await test.step('8. Return home and verify cart', async () => {
    await checkoutPage.backHomeButton.click();

    await expect(loggedInPage).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

});
