/// <reference types="node" />
import { test,expect } from "@playwright/test";
import path from "path"

test("Learn Multiple Fileupload", async ({page}) => {
await page.goto("https://www.leafground.com/file.xhtml")
await page.waitForTimeout(2000);

let fileUpl = page.locator("(//input[@type='file'])[2]")
let file1="opentaps_logo.png";
let file2="TestLeafLogo.png";
fileUpl.setInputFiles([path.join(__dirname, '../../Data/'+file1),path.join(__dirname, '../../Data/'+file2)])
expect(page.locator("//div[text()='opentaps_logo.png']").getByText(file1));
expect(page.locator("//div[text()='TestLeafLogo.png']").getByText(file2));
})