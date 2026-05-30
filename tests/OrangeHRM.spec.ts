import { test, expect } from '@playwright/test';
 
test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
 
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});
 
test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
 
  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();
 
  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
 
 
 
test('Verify Google application', async ({ page }) => {
  await page.goto('https://google.com/');
 
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Google/);
});



import { test, expect } from '@playwright/test';
 
test('Orange HRM login', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
 
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
 
  await page.getByRole('button', { name: /Login/i }).click();
 
  await expect(page).toHaveURL(/dashboard\/index/);
});

