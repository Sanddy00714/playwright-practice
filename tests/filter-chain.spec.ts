
import { test, expect, type Page, type Locator } from '@playwright/test';
// Find a product card by its name
function productCard(page: Page, name: string): Locator {
  return page.getByTestId('inventory-item').filter({
    hasText: name,
  });
}

test.describe('Filter chain tests', () => {

  // Login before every test
  test.beforeEach(async ({ page }) => {
    await page.goto('/');

    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();

    await expect(page).toHaveURL(/inventory.html/);
  });

  // 1. Add a specific product by name
  test('adds a specific product by name', async ({ page }) => {
    const card = productCard(page, 'Sauce Labs Bike Light');

    await card.getByRole('button', { name: 'Add to cart' }).click();

    await expect(
      card.getByRole('button', { name: 'Remove' })
    ).toBeVisible();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

  // 2. Add three named products
  test('adds three named products', async ({ page }) => {
    const products = [
      'Sauce Labs Backpack',
      'Sauce Labs Onesie',
      'Sauce Labs Fleece Jacket',
    ];

    for (const name of products) {
      const card = productCard(page, name);
      await card.getByRole('button', { name: 'Add to cart' }).click();
    }

    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('3');
  });

  // 3. Count cards with and without Remove buttons
  test('counts cards that are in the cart', async ({ page }) => {
    const products = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ];

    for (const name of products) {
      await productCard(page, name)
        .getByRole('button', { name: 'Add to cart' })
        .click();
    }

    const cards = page.getByTestId('inventory-item');

    const cardsInCart = cards.filter({
      has: page.getByRole('button', { name: 'Remove' }),
    });

    const cardsNotInCart = cards.filter({
      hasNot: page.getByRole('button', { name: 'Remove' }),
    });

    await expect(cardsInCart).toHaveCount(2);
    await expect(cardsNotInCart).toHaveCount(4);
  });

  // 4. T-shirt filter finds two products
  test('T-shirt filter finds two products', async ({ page }) => {
    const cards = page.getByTestId('inventory-item');

    const tShirts = cards.filter({
      hasText: 'T-Shirt',
    });

    const otherProducts = cards.filter({
      hasNotText: 'T-Shirt',
    });

    await expect(tShirts).toHaveCount(2);
    await expect(otherProducts).toHaveCount(4);
  });

  // 5. Remove a product by name
  test('removes a product by name', async ({ page }) => {
    const card = productCard(page, 'Sauce Labs Backpack');

    await card.getByRole('button', { name: 'Add to cart' }).click();

    await card.getByRole('button', { name: 'Remove' }).click();

    await expect(
      card.getByRole('button', { name: 'Add to cart' })
    ).toBeVisible();

    await expect(
      page.getByTestId('shopping-cart-badge')
    ).toHaveCount(0);
  });

  // 6. Check price of a named product
  test('price of a named product', async ({ page }) => {
    const card = productCard(page, 'Sauce Labs Fleece Jacket');

    await expect(
      card.getByTestId('inventory-item-price')
    ).toHaveText('$49.99');
  });

});
