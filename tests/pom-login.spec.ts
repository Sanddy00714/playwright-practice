
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';

test('1. valid user logs in', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory\.html/);
});

test('2. locked-out user sees an error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');

  await expect(loginPage.error).toContainText('locked out');
});

test('3. wrong password shows an error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong_password');

  await expect(loginPage.error).toContainText('do not match');
});

test('4. sort products and add one to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await inventoryPage.sortBy('Price (low to high)');

  await expect(inventoryPage.items.first())
    .toContainText('Sauce Labs Onesie');

  await inventoryPage.addToCart('Sauce Labs Onesie');

  await expect(inventoryPage.cartBadge).toHaveText('1');
});
