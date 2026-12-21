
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

    await expect(inventoryPage.items.first())
      .toContainText('Sauce Labs Onesie');
  });

  await test.step('3. Add Onesie to cart', async () => {
    await inventoryPage.addToCart('Sauce Labs Onesie');

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  await test.step('4. Verify cart contents', async () => {
    await inventoryPage.cartLink.click();

    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.items.first())
      .toContainText('Sauce Labs Onesie');

    await expect(cartPage.checkoutButton).toBeVisible();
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
    expect.soft(await checkoutPage.itemTotal.textContent())
      .toContain('$7.99');

    expect.soft(await checkoutPage.tax.textContent())
      .toContain('$0.64');

    expect.soft(await checkoutPage.total.textContent())
      .toContain('$8.63');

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
