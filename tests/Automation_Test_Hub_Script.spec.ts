import { test, chromium } from '@playwright/test';
  test('Open Chrome in Incognito and search', async () => {
  test.setTimeout(50000);
  // 👉 Launch Chrome browser (not default Chromium)
  const browser = await chromium.launch({
    channel: 'chrome',   // opens Google Chrome
    headless: false      // visible browser
  });

  // 👉 Create Incognito context
  const context = await browser.newContext();

  // 👉 Open new page
  const page = await context.newPage();

  // 👉 Navigate to Google
  await page.goto('https://www.google.com');

  // 👉 Handle Google consent popup (if appears)
  try {
    await page.getByRole('button', { name: /accept/i }).click({ timeout: 5000 });
  } catch (e) {
    console.log('No popup');
  }

  // 👉 Wait for search box
  await page.waitForSelector('textarea[name="q"]');

  // 👉 Type search text
  await page.locator('textarea[name="q"]').fill('Automation test hub');

  // 👉 Press Enter
  await page.keyboard.press('Enter');

  // Optional wait to see result
  //await page.waitForTimeout(5000);
  //For captcha
 // await page.pause();
  await page.waitForTimeout(9000);

  //For clicking on Review option
  await page.locator('//c-wiz//a//span[text()="Reviews"]').click();

  //click on Write review button
  await page.locator('//a//span [text()="Write a review"]').click();

  await page.getByRole('link', { name: 'Four stars' }).click();

  await page.locator('//input[@type="email"]').fill("kadam.prajakta14@gmail.com");
  await page.locator('//button//span[text()="Next"]').click();

  // Close browser
 // await browser.close();

});


