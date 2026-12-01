import {test,expect} from "@playwright/test"

test('learn assertions',async ({page}) => {

await page.goto('https://leaftaps.com/opentaps/control/main')

let pageTitle=await page.title()
console.log(pageTitle);//Leaftaps - TestLeaf Automation Platform

let pageUrl=page.url()
//console.log(page.url());
console.log(pageUrl)//https://leaftaps.com/opentaps/control/main


//generic assertion or non-retry assertion.
expect(pageTitle).toBe("Leaftaps - TestLeaf Automation Platform")
expect(pageUrl).toContain('https://leaftaps.com')


//locator or retry assertion (5s-default assertion)

await expect(page).toHaveURL("https://leaftaps.com/opentaps/control/main")
//await expect.soft(page).toHaveTitle("Leaftaps - TestLeaf ")



/* hard and soft assertions
by default- hard assertion,it stops or terminates the execution 
soft assertion, even if any line of code fails,still completes execution of other part of code */

let unameRef=page.locator('//input[@id="username"]')

await expect(page.locator('//input[@id="username"]')).toBeVisible()

await expect(unameRef).toBeEditable()

//soft assertion
//await expect.soft(unameRef).toBeDisabled()

console.log("Assertion completed successfully");

})