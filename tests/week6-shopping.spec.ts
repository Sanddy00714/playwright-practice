
import { test, expect, type Page, type Locator } from '@playwright/test';

// Reusable product locator
function productCard(page: Page, name: string): Locator {
  return page.getByTestId('inventory-item').filter({
    hasText: name
  });
}

test('user can complete a shopping order',{tag: '@smoke'}, async ({ page }) => {

  // Step 1: Login
  await test.step('1. Login to the application', async () => {
    await page.goto('/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  // Step 2: Sort products
  await test.step('2. Sort products ', async () => {
    const sortDropdown = page.getByRole('combobox');

    await sortDropdown.selectOption({ label: 'Price (low to high)' });

    await expect(sortDropdown).toHaveValue('lohi');

    await expect(
      page.getByTestId('inventory-item-name').first()
    ).toHaveText('Sauce Labs Onesie');
  });

  // Step 3: Add Onesie and Bike Light
  await test.step('3. Add Onesie and Bike Light', async () => {
    const onesie = productCard(page, 'Sauce Labs Onesie');
    const bikeLight = productCard(page, 'Sauce Labs Bike Light');

    await onesie.getByRole('button', { name: 'Add to cart' }).click();

    await bikeLight.getByRole('button', { name: 'Add to cart' }).click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
  });

  // Step 4: Open cart and remove Bike Light
  await test.step('4. Open cart and remove Bike Light', async () => {
    await page.getByTestId('shopping-cart-link').click();

    const bikeLight = productCard(page, 'Sauce Labs Bike Light');

    await bikeLight.getByRole('button', { name: 'Remove' }).click();

    // Exactly one product should remain
    await expect(page.getByTestId('inventory-item')).toHaveCount(1);

    // Cart badge should show one item
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    // Bike Light should no longer exist
    await expect(bikeLight).toHaveCount(0);
  });

  // Step 5: Continue without filling the form
  await test.step('5. Continue with empty form', async () => {
    await page.getByRole('button', { name: 'Checkout' }).click();

    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByTestId('error')).toContainText(
      'First Name is required'
    );
  });

  // Step 6: Fill checkout form
  await test.step('6. Fill checkout form', async () => {
    await page.getByPlaceholder('First Name').fill('Sandeep');

    await page.getByPlaceholder('Last Name').fill('Bhatta');

    await page.getByPlaceholder('Zip/Postal Code').fill('44600');

    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
  });

  // Step 7: Verify totals using soft assertions
  await test.step('7. Verify totals', async () => {
    await expect.soft(page.getByTestId('subtotal-label')).toHaveText(
      'Item total: $7.99'
    );

    await expect.soft(page.getByTestId('tax-label')).toHaveText(
      'Tax: $0.64'
    );

    await expect.soft(page.getByTestId('total-label')).toHaveText(
      'Total: $8.63'
    );
  });

  // Step 8: Finish order and return home
  await test.step('8. Finish order and Back Home', async () => {
    await page.getByRole('button', { name: 'Finish' }).click();

    await expect(page.getByTestId('complete-header')).toHaveText(
      'Thank you for your order!'
    );

    await page.getByRole('button', { name: 'Back Home' }).click();

    await expect(page.getByTestId('title')).toHaveText('Products');

    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  });

});
