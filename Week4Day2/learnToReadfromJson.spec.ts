import {test} from "@playwright/test"

import data from "../../Data/leaftapLogin.json"


// console.log(data.username)//democsr2
// console.log(data.password)//crmsfa

//Executing in sequence. we can have control in playwright.conifg.ts file as well for fullyParallel:true or false
test.describe.serial('Run in serial mode',async()=>{
    
for(let credentials of data){

test(`read data from JSON file ${credentials.TCID}`,async ({page}) => {

await page.goto('https://leaftaps.com/opentaps/control/main')

await page.locator('#username').fill(credentials.username)

await page.locator('#password').fill(credentials.password)

await page.locator('.decorativeSubmit').click()
    
})

}

})