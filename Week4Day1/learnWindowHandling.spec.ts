import { test,expect } from "@playwright/test";

test("Learn window(next tab/new window) handling", async ({page,context}) => {
await page.goto("https://www.amazon.in/")
await page.waitForTimeout(2000);

//Parent window search box locator
let searchBox=page.locator("#twotabsearchtextbox");
searchBox.fill('iphone 17 pro');
searchBox.press('Enter');

//Registering Event listener and create promise
let parentWin = context.waitForEvent('page');
//click action to get the page
await page.locator("(//span[contains(text(),'iPhone 17 Pro 256 GB')])[1]").click();
// resolve event listener promise and capture new page reference
let childWin = await parentWin;

await childWin.waitForLoadState('domcontentloaded');
//print the title of child window
let childpageTitle=await childWin.title();
console.log("Child window title is: "+childpageTitle);

//print the price of the product in child window
let price=await childWin.locator("(//span[@class='a-price-whole'])[1]").textContent();
console.log("Price of the product is: "+price);

//print the title of parent window
let parentpageTitle=await page.title();
console.log("Parent window title is: "+parentpageTitle);

//this line will take you to parent window and then click on Electronics link
await page.bringToFront();

//you can comment above line, directly use the below line 
// when you are  in child window and observe Electronics ll be clicked in parent window
await page.locator("//a[contains(text(),'Electronics')]").click();

})