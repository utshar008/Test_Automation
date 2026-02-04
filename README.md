# Saucedemo Automation Tests

## Installation
npm install

## Run Individual Tests
npx playwright test tests/q1-locked.js  
npx playwright test tests/q2-standard.js  
npx playwright test tests/q3-performance.js  

## Run All Tests Together
npx playwright test

## Generate Allure Report
npx allure generate allure-results -o allure-report --clean  
npx allure open allure-report