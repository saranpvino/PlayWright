/// <reference types="node" />
import { test } from "@playwright/test";
import path from "path"

test("Learn Direct Fileupload", async ({page}) => {
await page.goto("https://www.leafground.com/file.xhtml")
await page.waitForTimeout(2000);

//Direct upload or with ref
//await page.locator("(//input[@type='file'])[1]").setInputFiles('Data/opentaps_logo.png');
let fileUpl = page.locator("(//input[@type='file'])[1]")
//Relative Path
//fileUpl.setInputFiles('Data/opentaps_logo.png');
//Absolute Path
fileUpl.setInputFiles(path.join(__dirname, '../../Data/opentaps_logo.png'))
//If Absolute path 'C:\Users\vinot\Downloads\' using path.join()
//fileUpl.setInputFiles(path.join('C:', 'Users', 'vinot', 'Downloads', 'PW-W4-FileUpload.pdf'))
})

/* test.only("Learn Event listener for Fileupload",async({page})=>{
await page.goto("https://the-internet.herokuapp.com/upload")
await page.waitForTimeout(2000);

//Register event and  create promise
let uploadRef= page.waitForEvent('filechooser');
//Click action
await page.locator("#drag-drop-upload").click()
//resolve the promise and set ref
let fileUpload = await uploadRef;
//Relative Path
//fileUpload.setFiles('Data/opentaps_logo.png')
//Absolute Path
fileUpload.setFiles(path.join(__dirname, '../../Data/opentaps_logo.png'))
//fileUpload.setFiles(path.join('C:', 'Users', 'vinot', 'Downloads', 'PW-W4-FileUpload.pdf')) 
})*/
