import { test, expect } from '@playwright/test';

test('Book flight ticket on MakeMyTrip', async ({ page }) => {

  // 👉 Step 1: Open website (normal window)
  await page.goto('https://www.makemytrip.com');

  // 👉 Step 2: Handle login popup (VERY IMPORTANT)
  await page.waitForTimeout(3000);
  await page.keyboard.press('Escape'); // closes popup

  // 👉 Step 3: Click on Flights tab
  await page.getByText('Flights').click();

  // 👉 Step 4: Select From City
  await page.getByPlaceholder('From').click();
  await page.getByPlaceholder('From').fill('Mumbai');

  await page.getByText('Mumbai, India').first().click();

  // 👉 Step 5: Select To City
  await page.getByPlaceholder('To').click();
  await page.getByPlaceholder('To').fill('Delhi');

  await page.getByText('New Delhi, India').first().click();

  // 👉 Step 6: Select Departure Date
  await page.locator('//label[@for="departure"]').click();
  await page.locator('//div[@aria-label="Fri May 10 2026"]').click(); // dynamic

  // 👉 Step 7: Click Search
  await page.getByRole('button', { name: 'Search' }).click();

  // 👉 Step 8: Wait for search results
  await page.waitForLoadState('networkidle');

  // 👉 Step 9: Select first flight
  await page.locator('//button[contains(text(),"Book Now")]').first().click();

  // 👉 Step 10: Handle new tab (if opens)
  const [newPage] = await Promise.all([
    page.context().waitForEvent('page'),
    page.locator('//button[contains(text(),"Book Now")]').first().click()
  ]);

  await newPage.waitForLoadState();

  // 👉 Step 11: Continue booking (dummy step)
  await newPage.getByText('Continue').click();

});