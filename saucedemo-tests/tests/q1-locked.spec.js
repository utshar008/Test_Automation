import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.js';
import { users } from '../helpers/users.js';

test('Q1: Locked out user login error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.locked.username, users.locked.password);
  const error = await loginPage.getErrorMessage();
  expect(error).toBe('Epic sadface: Sorry, this user has been locked out.');
});