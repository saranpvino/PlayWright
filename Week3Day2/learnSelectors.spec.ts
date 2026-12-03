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

//await page.getByPlaceholder('Search apps or items...').click()
await page.getByRole('combobox',{name:"Search apps or items..."}).fill('leads')

//getByTestid  ex:data-testid="heading"
// await page.getByTestId('heading').click()

})