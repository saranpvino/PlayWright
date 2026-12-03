import {test} from '@playwright/test'
test('To implement cssSelectors,Xpath and Locators',async ({page}) => {
    await page.goto("http://leaftaps.com/opentaps/control/main");
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='username']").fill("Demosalesmanager");
    await page.locator("//input[@id='password']").fill("crmsfa");
    await page.locator("//input[@class='decorativeSubmit']").click();
    await page.waitForTimeout(2000);
    await page.locator("//a/img").click();
    await page.locator("//a[text()='Leads']").click();
    await page.locator("//ul//a[text()='Create Lead']").click();
    await page.locator("#createLeadForm_companyName").fill("Test Company");
    await page.locator("#createLeadForm_firstNameLocal").fill("fName");
    await page.locator("#createLeadForm_lastNameLocal").fill("lName");
    await page.locator("#createLeadForm_personalTitle").fill("Mrs.");
    await page.locator("#createLeadForm_generalProfTitle").fill("Hello..");
    await page.locator("#createLeadForm_annualRevenue").fill("123456");
    await page.locator("#createLeadForm_departmentName").fill("testDept");
    await page.locator("#createLeadForm_primaryPhoneNumber").fill("0247987456");
    await page.getByRole('button',{name:'Create Lead'}).click();
})