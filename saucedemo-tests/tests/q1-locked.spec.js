// tests/q1-locked.spec.js
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.js';
import { InventoryPage } from '../pages/inventory.js';
import { users } from '../helpers/users.js';

test('Q1: Locked out user login error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.locked.username, users.locked.password);

  // exact মেসেজ দিয়ে চেক করো
  await expect(loginPage.errorMessage).toHaveText(
    'Epic sadface: Sorry, this user has been locked out.'
  );

  // অথবা contains দিয়ে (যদি exact না চাও)
  // await expect(loginPage.errorMessage).toContainText('locked out');
});