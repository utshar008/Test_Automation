import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { LoginPage } from '../pages/login.js';
import { InventoryPage } from '../pages/inventory.js';
import { users } from '../helpers/users.js';

test('Q3: Performance glitch user purchase', async ({ page }) => {
  
  await allure.epic('Saucedemo Automation Tests');
  await allure.feature('Purchase Journey');
  await allure.story('Performance Glitch User - Sort Z to A & Single Item Checkout');

  test.slow();

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.performance.username, users.performance.password);

  await page.waitForLoadState('networkidle', { timeout: 120000 });
  await page.waitForTimeout(10000);

  const inventoryPage = new InventoryPage(page);
  await inventoryPage.resetAppState();

  await inventoryPage.sortZtoA();

  await inventoryPage.addToCart(0);

  const firstItem = page.locator('.inventory_item').first();
  const removeBtn = firstItem.locator('button:has-text("Remove")');
  await expect(removeBtn).toBeVisible({ timeout: 20000 });

  await inventoryPage.goToCart();

  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Utsha');
  await page.locator('[data-test="lastName"]').fill('Rahman');
  await page.locator('[data-test="postalCode"]').fill('12345');
  await page.locator('[data-test="continue"]').click();

  const productName = await page.locator('.inventory_item_name').textContent();
  expect(productName.trim()).toBe('Test.allTheThings() T-Shirt (Red)');

  const total = await page.locator('.summary_total_label').textContent();
  expect(total).toContain('Total: $');

  await page.locator('[data-test="finish"]').click();

  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

  await inventoryPage.resetAppState();
  await inventoryPage.logout();
  await expect(page.locator('[data-test="login-button"]')).toBeVisible({ timeout: 10000 });
});