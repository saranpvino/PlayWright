import { test,expect } from "@playwright/test";

test("To do Frames,Alerts and Assertions", async ({page}) => {
await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm")
await page.waitForTimeout(2000);

page.on('dialog', async(alert) => {
    console.log(`Dialog message: ${alert.message()}`);
    await alert.accept();
  })
  
//await page.waitForLoadState('domcontentloaded');
await page.frameLocator("#iframeResult").locator("//button[text()='Try it']").click();
await expect(page.frameLocator("#iframeResult").locator("//p[@id='demo']")).toHaveText("You pressed OK!");

})