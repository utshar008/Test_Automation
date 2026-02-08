import { test, expect } from '@playwright/test';
import { allure} from 'allure-playwright'; 
import { LoginPage } from '../pages/login.js';
import { users } from '../helpers/users.js';

test('Q1: Locked out user login error', async ({ page }) => {
  
  
  await allure.epic('Saucedemo Automation Tests');
  await allure.feature('Login Validation');
  await allure.story('Locked Out User - Error Message Check');

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.locked.username, users.locked.password);
  const error = await loginPage.getErrorMessage();
  expect(error).toBe('Epic sadface: Sorry, this user has been locked out.');
});