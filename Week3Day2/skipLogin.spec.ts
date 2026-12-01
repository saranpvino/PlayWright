import {test,expect} from "@playwright/test"

test.use({
    storageState:'Data/sessionDetails.json'

})

test('storageState to skip the login',async ({page}) => {

//await page.goto("https://login.salesforce.com/")

await page.goto("https://orgfarm-6d28dcc693-dev-ed.develop.lightning.force.com/lightning/page/home")

await page.getByTitle('App Launcher').click()

await page.waitForTimeout(2000);
})