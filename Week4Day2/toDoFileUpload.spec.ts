/// <reference types="node" />
import { expect, test } from "@playwright/test";
import path from "path";
test.only("To do Direct Fileupload",async({page})=>{
await page.goto("https://www.naukri.com/registration/createAccount")
await page.waitForTimeout(2000);
await page.locator('.textWrap').nth(0).click();
//await expect(page.getByText('Resume').nth(1)).toHaveText('Resume');
let fileupload= page.locator("//input[@type='file']").setInputFiles('Data/Saranya_coverletter.docx');
})