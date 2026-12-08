/// <reference types="node" />
import {test,expect} from "@playwright/test"
import path from "path"

test('learn playwright selectors', async ({page}) => {

await page.goto('https://login.salesforce.com/')

//hard and retry assertion 

await expect(page.getByAltText('Salesforce Homepage')).toBeVisible()

//getByRole

//await page.getByRole('textbox',{name:'Email'}).fill('gauthami.vn@testleaf.com')

//getByPlaceholder
await page.getByPlaceholder('Enter your email address...').fill('saranpvino@gmail.com')

await page.getByRole('button',{name:'Continue'}).click()

//getByLabel(This will locate the element whose aria-label attribute has the specified value)

await page.getByLabel('Password for saranpvino@gmail.com').fill('Immortal#100')

//getByText

await page.getByText('Log In',{exact:true}).click()
    
await page.waitForTimeout(2000);

//getByTitle
await page.getByTitle("App Launcher").click()
//await page.locator('.slds-button.slds-context-bar__button.slds-icon-waffle_container.slds-show').filter({hasText:"App Launcher"}).click()

//await page.waitForTimeout(2000);

//await page.getByText('View All',{exact:true}).nth(6).click() -> doesnot work
await page.getByRole('button',{name:"View All Applications"}).click()


let searchBox = page.getByPlaceholder("Search apps or items...");
searchBox.fill('Accounts');
//searchBox.press('Enter');

await page.locator("//mark[text()='Accounts']//ancestor::a").click();
await page.locator("//div[text()='New']//ancestor::a").click();
let accName ="testAccount4"
await page.locator("//input[@name='Name']").fill(accName);
await page.getByRole("combobox",{name:"Rating"}).click();
await page.locator("[data-value='Warm']").click();
await page.getByRole("combobox",{name:"Type"}).click();
await page.locator("[data-value='Prospect']").click();
await page.getByRole("combobox",{name:"Industry"}).click();
await page.locator("[data-value='Banking']").click();
await page.getByRole("combobox",{name:"Ownership"}).click();
await page.locator("[data-value='Public']").click();
await page.locator("[name='SaveEdit']").click();
await expect(page.getByText("Account "+'"'+accName+'"'+" was created.").first()).toContainText(accName);

//Direct upload using relative path
let fileName ='TestLeafLogo.png'
await page.locator("[name='fileInput']").setInputFiles('Data/'+fileName)
expect(page.locator("//div[text()='TestLeafLogo.png']").getByText(fileName));
await page.getByRole("button",{name:"Done"}).click();

/* //Using Event Listener
let upload = page.waitForEvent('filechooser');
await page.locator("[name='fileInput']").click();
let fileupl = await upload;
//file upload using absolute path
fileupl.setFiles(path.join(__dirname,'../../Data/TestLeafLogo.png')); */
await page.close();
})