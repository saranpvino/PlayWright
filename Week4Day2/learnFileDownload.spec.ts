import { test,expect} from "@playwright/test";
import path from "path"

test("Learn Direct Fileupload", async ({page}) => {
await page.goto("https://www.leafground.com/file.xhtml")
await page.waitForTimeout(2000);

//Register event and  create promise
let downloadRef= page.waitForEvent('download');
//Click action
await page.locator("//span[text()='Download']").click()
//resolve the promise and set ref
let fileDownload = await downloadRef;
//Relative Path
fileDownload.saveAs(`Data/${fileDownload.suggestedFilename()}`);

//non-retry assertion
expect(fileDownload.suggestedFilename()).toBe('TestLeafLogo.png')

//download was truth
expect(fileDownload.suggestedFilename()).toBeTruthy()
})