import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup("log in once and save the session", async ({ page }) => {
  await page.goto("/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByTestId('title')).toHaveText('Products'); // prove login worked BEFORE saving
  await page.context().storageState({ path: authFile });           // save the session
});