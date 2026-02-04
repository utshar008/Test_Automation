import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  timeout: 60000,
  expect: { timeout: 10000 },
  reporter: [
    ['list'],  // সাধারণ আউটপুট
    ['allure-playwright', { 
      outputFolder: 'allure-results',  // ← এটা অবশ্যই থাকতে হবে
      detail: true,                    // optional, আরও ডিটেল দেয়
    }]
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
    headless: true,
  },
  projects: [{ name: 'chromium' }],
});