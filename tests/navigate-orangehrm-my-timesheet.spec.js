// @ts-check
import { test, expect } from '@playwright/test';

test('Navigate to OrangeHRM, go to dashboard, and select My Timesheet', async ({ page }) => {
  // Go to login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Login
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/dashboard/);

  // Click on "Time" in the sidebar
  await page.click('a[href="/web/index.php/time/viewTimeModule"]');

  // Click on "Timesheets" in the topbar menu
  await page.click('nav[aria-label="Topbar Menu"] li:has-text("Timesheets")');

  // Select "My Timesheet" among options
  const myTimesheetOption = await page.$('button:has-text("My Timesheet"), a:has-text("My Timesheet")');
  if (myTimesheetOption) {
    await myTimesheetOption.click();
    // Optionally, verify navigation or page content
    await expect(page).toHaveURL(/timesheet/);
  } else {
    throw new Error('My Timesheet option not found');
  }
});
