import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.js';
import { InventoryPage } from '../pages/inventory.js';
import { users } from '../helpers/users.js';
test('Q3: Performance glitch user purchase', async ({ page }) => {
  test.slow(); 

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.performance.username, users.performance.password);

  const inventoryPage = new InventoryPage(page);
  await inventoryPage.resetAppState();

  await inventoryPage.sortZtoA();

  // Wait a bit extra for slow user
  await page.waitForTimeout(2000); // 2 sec extra (performance glitch-এর জন্য)

  await inventoryPage.addToCart(0);

  await inventoryPage.goToCart();

  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Utsha');
  await page.locator('[data-test="lastName"]').fill('Rahman');
  await page.locator('[data-test="postalCode"]').fill('12345');
  await page.locator('[data-test="continue"]').click();

  // Verify first product after Z-A sort
  await expect(page.locator('.inventory_item_name')).toHaveText('Test.allTheThings() T-Shirt (Red)');

  const totalText = await page.locator('.summary_total_label').innerText();
  expect(totalText).toContain('Total: $17.27'); // 15.99 + tax ~1.28

  await page.locator('[data-test="finish"]').click();

  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

  await inventoryPage.resetAppState();
  await inventoryPage.logout();
});