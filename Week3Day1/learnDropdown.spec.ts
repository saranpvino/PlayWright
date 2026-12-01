//page fixture - this should be run from root directory(npx playwright test filename.spec.ts --headed) as it takes config details from playwright.config.ts
//test.only will execute only this test if you run from root directory(with headed mode to see browser)

import test from "@playwright/test";

test.only("To select dropdown", async ({page}) => {
//use https://leafground.com/select.xhtml also to practice
//Refer notes to practice select drop down value/text/index based locators

await page.goto("https://www.telerik.com/contact");
await page.waitForTimeout(2000);
await page.selectOption("//select[@id='Dropdown-1']",{value:'General Inquiries'});
await page.selectOption("//select[@id='Dropdown-2']",{label:'DevCraft'});
await page.selectOption("//select[@id='Country-1']",{index:2});
await page.waitForTimeout(2000);

//To print all values of dropdown
let dropDownLocator = page.locator("//select[@id='Dropdown-1']/option");
let ddCount= await dropDownLocator.count();
console.log(await dropDownLocator.allInnerTexts());
    /*for(let i=0;i<ddCount;i++){
        console.log(await dropDownLocator.nth(i).innerText()); 
    }*/
});