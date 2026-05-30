import { test, expect } from '@playwright/test';

test('Purchase Mobile on Amazon', async ({ page }) => {

    await page.goto('https://www.amazon.in');
    await page.waitForLoadState('domcontentloaded');
    //await page.waitForSelector('[data-component-type="s-search-result"]', { timeout: 50000 });
    await page.locator('#twotabsearchtextbox').fill('iPhone 13');
    await page.keyboard.press('Enter');
    await page.locator('//button[@id ="a-autoid-1-announce"]').click();
    await page.locator('//a[normalize-space (text())="Go to Cart"]').click();
    await page.locator('//input[@name="proceedToRetailCheckout"]').click();
    await page.locator('input[name="email"]').fill('dummyuser@test.com');
    
    await page.locator('//input[@class="a-button-input"]').click(); //On Sign in page
    //await page.waitForTimeout(70000);

//For new user on Amazon
    if (await page.locator('//div[@id="intent-confirmation-container" and @class="a-section"]').isVisible())
    {
    await page.waitForTimeout(30000);    
    await page.locator('//input[@class="a-button-input" and @type ="submit"]').click();
    await page.waitForTimeout(30000);
    }




   /* await page.locator('//input[@text="password" and @id="ap_password"]').fill("12345");
    await page.locator('//input[@id="signInSubmit" and @type="submit"]').click();

    await page.waitForTimeout(70000);

    await page.locator('//input[@text="password" and @id="ap_password"]').fill("12345");
    await page.locator('//input[@id="signInSubmit" and @type="submit"]').click();

*/



    await page.close();

    });