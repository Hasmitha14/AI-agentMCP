// @ts-check
import { test, expect } from '@playwright/test';

test('Login, add iPhone X to cart, checkout, and confirm', async ({ page }) => {
  // Go to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.waitForTimeout(2000);

  // Login
  await page.fill('#username', 'rahulshettyacademy');
  await page.waitForTimeout(2000);
  await page.fill('#password', 'learning');
  await page.waitForTimeout(2000);
  await page.click('#signInBtn');
  await page.waitForTimeout(2000);

  // Wait for product cards to appear
  await page.waitForSelector('.card-title');
  await page.waitForTimeout(2000);

  // Find iPhone X product card and click 'Add to Cart'
  const productCards = await page.$$('.card');
  let found = false;
  for (const card of productCards) {
    const title = await card.$eval('.card-title', el => el.textContent?.trim());
    if (title && title.toLowerCase().includes('iphone x')) {
      const addButton = await card.$('button:has-text("Add")');
      await addButton?.click();
      found = true;
      await page.waitForTimeout(2000);
      break;
    }
  }
  expect(found).toBeTruthy();

  // Go to cart
  await page.click('a.nav-link.btn.btn-primary');
  await page.waitForTimeout(2000);

  // Confirm iPhone X is present in the cart BEFORE checkout
  const cartItems = await page.$$eval('h4.media-heading', items => items.map(i => i.textContent?.trim()));
  expect(cartItems.some(item => item && item.toLowerCase().includes('iphone x'))).toBeTruthy();

  // Checkout
  const checkoutButton = await page.$('button:has-text("Checkout")');
  if (checkoutButton) {
    await checkoutButton.click();
    await page.waitForTimeout(2000);
  }
});
