
import { test, expect, type Page, type Locator } from '@playwright/test';

// Reusable product card locator
function productCard(page: Page, name: string): Locator {
  return page.getByTestId('inventory-item').filter({
    hasText: name
  });
}

test.describe('Assertions on Sauce Demo', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();
  });

  // Task 1: Page URL and title
  test('1. lands on the inventory page', async ({ page }) => {
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page).toHaveTitle('Swag Labs');
  });

  // Task 2: Product count and empty cart
  test('2. product count and empty cart', async ({ page }) => {
    const products = page.getByTestId('inventory-item');

    await expect(products).toHaveCount(6);

    await expect(
      page.getByTestId('shopping-cart-badge')
    ).toHaveCount(0);
  });

  // Task 3: Backpack image source
  test('3. Backpack image source', async ({ page }) => {
    const backpackImage = page.getByRole('img', {
      name: 'Sauce Labs Backpack'
    });

    await expect(backpackImage).toHaveAttribute('src', /backpack/);
  });

  // Task 4: Button changes after adding
  test('4. button changes after adding', async ({ page }) => {
    const backpack = productCard(page, 'Sauce Labs Backpack');

    await backpack.getByRole('button', {
      name: 'Add to cart'
    }).click();

    await expect(
      backpack.getByRole('button', { name: 'Remove' })
    ).toBeVisible();

    await expect(
      backpack.getByRole('button', { name: 'Add to cart' })
    ).toHaveCount(0);
  });

  // Task 5: Custom assertion message
  test('5. custom assertion message', async ({ page }) => {
    const backpack = productCard(page, 'Sauce Labs Backpack');

    await backpack.getByRole('button', {
      name: 'Add to cart'
    }).click();

    const badge = page.getByTestId('shopping-cart-badge');

    await expect(
      badge,
      'cart badge after adding 1 item'
    ).toHaveText('1');
  });

  // Task 7: Soft assertions
  test('7. product names (soft)', async ({ page }) => {
    const names = page.getByTestId('inventory-item-name');

    await expect.soft(names.nth(0))
      .toHaveText('Sauce Labs Backpack');

    await expect.soft(names.nth(1))
      .toHaveText('Sauce Labs Bike Light');

    await expect.soft(names.nth(2))
      .toHaveText('Sauce Labs Bolt T-Shirt');
  });

});

// Task 6: Login page checks (outside describe)
test('6. password field and login error', async ({ page }) => {
  await page.goto('/');

  const password = page.getByPlaceholder('Password');

  await expect(password).toHaveAttribute('type', 'password');

  await page.getByPlaceholder('Username').fill('standard_user');

  await password.fill('wrong_password');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByTestId('error'))
    .toContainText('do not match');
});
