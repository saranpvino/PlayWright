import { chromium, test } from "@playwright/test";

//This test can be run from either root directory or direct directory of this file
test("To login into LeafTap Application", async ({page}) => {
await page.goto("http://leaftaps.com/opentaps/control/main");
await page.waitForTimeout(2000);
//Playwright Locators
/*await page.locator("//input[@id='username']").fill("democsr2");
await page.locator("//input[@id='password']").fill("crmsfa");
await page.locator("//input[@class='decorativeSubmit']").click();*/
//Playwright Selectors
await page.getByRole('textbox',{name:'Username'}).fill('democsr2');
await page.getByLabel('Password').fill('crmsfa');
await page.getByRole('button').click();
await page.waitForTimeout(2000);
});