import { test,expect } from "@playwright/test";

test("To Do window handling", async ({page,context}) => {
await page.goto("https://www.leafground.com/window.xhtml")
await page.waitForTimeout(2000);

//Registering Event listener and create promise
let parentWin = context.waitForEvent('page');
//Click 'Open' on Parent Window
await page.locator("//span[text()='Open']").click();
// resolve event listener promise and capture new page reference
let childWin = await parentWin;

//print tile of parent window
let parentTitle=await page.title();
console.log("Parent window title is: "+parentTitle);

//print title of child window
await childWin.waitForLoadState('domcontentloaded');
let childTitle = await childWin.title();
console.log("Child window title is: "+childTitle);

//Enter email and message in child window
await childWin.locator("#email").fill("saranpvino@gmail.com");
await childWin.locator("#message").fill("Playwright window handling");

})