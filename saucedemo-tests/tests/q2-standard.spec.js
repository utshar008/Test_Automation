import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.js';
import { InventoryPage } from '../pages/inventory.js';
import { users } from '../helpers/users.js';
test('Q2: Standard user full purchase journey', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);

  const inventoryPage = new InventoryPage(page);
  await inventoryPage.resetAppState();

  // Add items with better locator + wait
  for (let i = 0; i < 3; i++) {
    const addButton = page.locator(`.inventory_item button:has-text("Add to cart") >> nth=${i}`);
    await addButton.click();
    await expect(addButton).toHaveText('Remove'); // confirm added
  }

  await inventoryPage.goToCart();

  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('Utsha');
  await page.locator('[data-test="lastName"]').fill('Rahman');
  await page.locator('[data-test="postalCode"]').fill('12345');
  await page.locator('[data-test="continue"]').click();

  // Better verification
  await expect(page.locator('.summary_subtotal_label')).toBeVisible();
  await expect(page.locator('.summary_tax_label')).toBeVisible();
  const totalText = await page.locator('.summary_total_label').innerText();
  expect(totalText).toMatch(/Total: \$[0-9]+\.[0-9]{2}/); // like Total: $58.29

  await page.locator('[data-test="finish"]').click();

  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

  await inventoryPage.resetAppState();
  await inventoryPage.logout();
});