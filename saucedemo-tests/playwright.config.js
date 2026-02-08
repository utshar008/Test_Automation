import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  timeout: 180000,
  expect: { timeout: 30000 },
  reporter: [
    ['list'],
    ['allure-playwright', {
      resultsDir: 'allure-results',
    
      detail: true,
      suiteTitle: true,
      environmentInfo: {
        OS: process.platform,
        NODE_VERSION: process.version,
        PLAYWRIGHT_VERSION: require('@playwright/test/package.json').version,
        ALLURE_PLAYWRIGHT_VERSION: '3.4.5'
      }
    }]
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: true,
    viewport: { width: 1280, height: 720 },
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
});