import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { LoginPage } from '../pages/login.js';
import { InventoryPage } from '../pages/inventory.js';
import { users } from '../helpers/users.js';

test('Q2: Standard user full purchase journey', async ({ page }) => {
  
  // console.log('Starting test: Q2 - Standard user full purchase journey');
  await allure.epic('Saucedemo Automation Tests');
  await allure.feature('Purchase Journey');
  await allure.story('Standard User - Add 3 Items, Checkout & Verify');

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);

  const inventoryPage = new InventoryPage(page);
  await inventoryPage.resetAppState();

  for (let i = 0; i < 3; i++) {
    await inventoryPage.addToCart(i);

    const itemLocator = page.locator('.inventory_item').nth(i);
    const removeBtn = itemLocator.locator('button:has-text("Remove")');
    await expect(removeBtn).toBeVisible({ timeout: 15000 });
  }

  await expect(page.locator('.shopping_cart_badge')).toHaveText('3');

  await inventoryPage.goToCart();

  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Utsha');
  await page.locator('[data-test="lastName"]').fill('Rahman');
  await page.locator('[data-test="postalCode"]').fill('12345');
  await page.locator('[data-test="continue"]').click();

  for (let i = 0; i < 3; i++) {
    const nameLocator = page.locator('.inventory_item_name').nth(i);
    const productName = await nameLocator.textContent();
    expect(productName).toContain('Sauce Labs');
  }

  const subtotal = await page.locator('.summary_subtotal_label').textContent();
  const tax = await page.locator('.summary_tax_label').textContent();
  const total = await page.locator('.summary_total_label').textContent();

  expect(subtotal).toMatch(/Item total: \$[0-9]+\.[0-9]{2}/);
  expect(total).toMatch(/Total: \$[0-9]+\.[0-9]{2}/);

  await page.locator('[data-test="finish"]').click();

  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

  await inventoryPage.resetAppState();
  await inventoryPage.logout();

  
  await expect(page.locator('[data-test="login-button"]')).toBeVisible({ timeout: 10000 });
});