import test, { expect } from "@playwright/test";

test.only("To do with locators,xpath,assertions and selectors", async ({page}) => {

await page.goto("https://login.salesforce.com");
await page.waitForTimeout(2000);
await page.locator('[class="slds-input"]').fill('saranpvino@gmail.com');
await page.locator('[type="button"]').click();
await page.locator('[name="password"]').fill('Immortal#100');
await page.locator('[type="button"]').nth(1).click();
await page.waitForTimeout(10000);
await page.locator("[title='App Launcher']").click();
await page.locator("//button[contains(text(),'View All')]").click();
await page.locator("//div[@data-name='Sales']").click();
await page.locator("//a/span[text()='Leads']/ancestor::one-app-nav-bar-item-root").click();
await page.locator("//button[text()='New']/parent::lightning-button").click();
await page.locator("//button[@aria-label='Salutation']/parent::div").click();
await page.locator("//lightning-base-combobox-item[@data-value='Mrs.']").click();
const lName='Devi';
await page.locator("[name='lastName']").fill(lName);
await page.locator("[name='Company']").fill('Devi Pvt Ltd');
await page.locator("[name='SaveEdit']").click();
await expect(page.getByText('Lead "Mrs. '+lName+'" was created.')).toContainText(lName);
});