import { test, expect } from '@playwright/test';
test('Vtiger Invalid Login', async ({ page }) => {
    await page.goto('http://localhost:100');
    await page.locator("//input[@name='user_name']").fill("admin");
    await page.locator("//input[@name='user_password']").fill("admin123");
    await page.locator("//input[@name= 'Login']").click();
    await expect(page).toHaveTitle(/vtiger CRM/);

});

test('Vtiger valid Login', async ({ page }) => {
    await page.goto('http://localhost:100');
    await page.locator("//input[@name='user_name']").fill("admin");
    await page.locator("//input[@name='user_password']").fill("admin");
    await page.locator("//input[@name= 'Login']").click();
    await expect(page).toHaveTitle(/vtiger CRM/);

});

test('Vtiger Lead,', async ({ page }) => {

    await page.goto('http://localhost:100');
    await page.locator("//input[@name='user_name']").fill("admin");
    await page.locator("//input[@name='user_password']").fill("admin");
    await page.locator("//input[@name= 'Login']").click();
   // await expect(page).toHaveTitle(/vtiger CRM/);

    await page.locator('//*[@id="tabcontent"]/table/tbody/tr/td[12]/a').click();
    await page.locator("//a[text()='New Lead']").click();
    await page.locator("//input[@name='lastname']").fill("Test1");
    await page.locator("//input[@name= 'company']").fill("Test2");

    await page.locator("//input[@name= 'designation']").fill("Test2");
    await page.locator("//input[@name= 'annualrevenue']").fill("10000");
    await page.locator("//input[@name= 'noofemployees']").fill("2000");
    await page.locator("//input[@name= 'yahooid']").fill("abc@yahoo.com");
    await page.locator("//input[@name= 'phone']").fill("123456");

    await page.locator("//input[@name= 'mobile']").fill("9773122");
    await page.locator("//input[@name= 'fax']").fill("0789456");
    await page.locator("//input[@name= 'email']").fill("prajakta@gmail.com");
    await page.locator("//input[@name= 'website']").fill("www.google.com");
    
//Address Information
   
    await page.locator("//textarea[@name='lane']").fill("This is lane section");
    await page.locator("//input[@name= 'city']").fill("Mumbai");
    await page.locator("//input[@name='state']").fill("Maharashtra");
    await page.locator("//input[@name='code']").fill("400078");
    await page.locator("//input[@name='country']").fill("India");
    
 //Description Information
    await page.locator("//textarea[@name='description']").fill("This is description section");

    await page.locator("//input[@name= 'button']").nth(0).click();

//Leads
    await page.locator("//a[text()='Leads']").nth(0).click();
    await page.locator("//input[@name='lastname']").nth(1).fill("Website");
    await page.locator("//input[@value='Search']").nth(1).click();
    
//Logout    
    await page.locator("//a[text()='Logout']").click();

    


});