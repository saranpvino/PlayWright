import {test,expect} from "@playwright/test"


test('learn playwright selectors', async ({page}) => {



await page.goto('https://login.salesforce.com/')


//hard and retry assertion 


await expect(page.getByAltText('Salesforce Homepage')).toBeVisible()


//getByRole


//await page.getByRole('textbox',{name:'Email'}).fill('gauthami.vn@testleaf.com')


//getByPlaceholder
await page.getByPlaceholder('Enter your email address...').fill('saranpvino@gmail.com')


await page.getByRole('button',{name:'Continue'}).click()


//getByLabel
await page.getByLabel('Password for saranpvino@gmail.com').fill('Immortal#100')


//getByText
await page.getByText('Log In',{exact:true}).click()
    
//getByTitle
await page.waitForTimeout(90000);

//Storage State
await page.context().storageState({path:'Data/sessionDetails.json'});
});