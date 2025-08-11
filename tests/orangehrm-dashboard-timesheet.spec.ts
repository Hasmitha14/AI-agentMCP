import { test, expect } from '@playwright/test';

test('Login to OrangeHRM, go to dashboard, and click My Timesheet', async ({ page }) => {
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

  // Go to dashboard (should land after login)
  await expect(page).toHaveURL(/dashboard/);
  await page.waitForTimeout(2000);

  // Click on "Time" in the sidebar
  await page.click('a[href="/web/index.php/time/viewTimeModule"]');
  await page.waitForTimeout(2000);

  // Click on "Timesheets" in the topbar menu
  await page.click('nav[aria-label="Topbar Menu"] li:has-text("Timesheets")');
  await page.waitForTimeout(2000);

  // Click on "My Timesheet" if present
  const myTimesheet = await page.$('a:has-text("My Timesheet")');
  if (myTimesheet) {
    await myTimesheet.click();
    await page.waitForTimeout(2000);
  }
});
