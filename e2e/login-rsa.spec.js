// @ts-check
import { test, expect } from '@playwright/test';

test('Navigate and login to Rahul Shetty Academy', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.waitForTimeout(2000);
  await page.fill('#username', 'rahulshettyacademy');
  await page.waitForTimeout(2000);
  await page.fill('#password', 'learning');
  await page.waitForTimeout(2000);
  await page.click('#signInBtn');
  await page.waitForTimeout(2000);
  // Optionally, check for successful login by waiting for product cards
  await expect(page.locator('.card-title')).toBeVisible();
});
