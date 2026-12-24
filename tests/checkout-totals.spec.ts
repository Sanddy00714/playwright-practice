
import { test, expect } from '../src/fixtures';
import products from '../src/data/products.json';
import { calculateTax, formatPrice } from '../src/utils/price';

test.use({
  storageState: 'playwright/.auth/user.json',
});

// One test for every product
for (const product of Object.values(products)) {

  test(`checkout totals: ${product.name}`, async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {

    // 1. Open inventory
    await inventoryPage.goto();

    // 2. Add product
    await inventoryPage.addProductToCart(product.name);

    // 3. Open cart
    await inventoryPage.header.openCart();

    // 4. Checkout
    await cartPage.checkoutButton.click();

    // 5. Fill customer information
    await checkoutPage.fillInfo(
      'Test',
      'User',
      '12345'
    );

    // 6. Continue to checkout overview
    await checkoutPage.continue();

    // 7. Calculate expected values
    const subtotal = product.price;
    const tax = calculateTax(subtotal);
    const total = subtotal + tax;

    // 8. Verify checkout amounts
    await expect.soft(checkoutPage.itemTotal)
      .toHaveText(`Item total: ${formatPrice(subtotal)}`);

    await expect.soft(checkoutPage.tax)
      .toHaveText(`Tax: ${formatPrice(tax)}`);

    await expect.soft(checkoutPage.grandTotal)
      .toHaveText(`Total: ${formatPrice(total)}`);

  });
}

// Test multiple products together
test('checkout totals: Backpack and Bike Light', async ({
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {

  await inventoryPage.goto();

  await inventoryPage.addProductToCart(products.backpack.name);
  await inventoryPage.addProductToCart(products.bikeLight.name);

  await inventoryPage.header.openCart();

  await cartPage.checkoutButton.click();

  await checkoutPage.fillInfo(
    'Test',
    'User',
    '12345'
  );

  await checkoutPage.continue();

  // Calculate combined subtotal, tax and total
  const subtotal =
    products.backpack.price + products.bikeLight.price;

  const tax = calculateTax(subtotal);
  const total = subtotal + tax;

  await expect.soft(checkoutPage.itemTotal)
    .toHaveText(`Item total: ${formatPrice(subtotal)}`);

  await expect.soft(checkoutPage.tax)
    .toHaveText(`Tax: ${formatPrice(tax)}`);

  await expect.soft(checkoutPage.grandTotal)
    .toHaveText(`Total: ${formatPrice(total)}`);

});
