import { test, expect } from '@playwright/test';

test('Login to OrangeHRM and click My Timesheet', async ({ page }) => {
  // Go to login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.waitForTimeout(2000);

  // Login
  await page.fill('input[name="username"]', 'Admin');
  await page.waitForTimeout(2000);
  await page.fill('input[name="password"]', 'admin123');
  await page.waitForTimeout(2000);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(2000);

  // Wait for dashboard to load
  await page.waitForSelector('nav[aria-label="Topbar Menu"]');
  await page.waitForTimeout(2000);

  // Click on "Time" in the sidebar
  await page.click('a[href="/web/index.php/time/viewTimeModule"]');
  await page.waitForTimeout(2000);

  // Click on "Timesheets" in the topbar menu
  await page.click('nav[aria-label="Topbar Menu"] li:has-text("Timesheets")');
  await page.waitForTimeout(2000);

  // Optionally, verify navigation
  await expect(page).toHaveURL(/timesheet/);
});
