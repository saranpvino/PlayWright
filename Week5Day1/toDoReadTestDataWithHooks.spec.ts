import {test} from "@playwright/test"

import {parse} from "csv-parse/sync"
import fs from 'fs'
import path from 'path'

test.describe.serial('To Create Lead in LeafTap Application',async()=>{
    let parsedData:any[]
    test.beforeAll('To retrieve Test Data from CSV file',async()=>{
        console.log("Before All method")
        //Relative Path
        //let value=fs.readFileSync("Data/leaftapLogin.csv")
        //Absolute Path
        let csvFilePath = path.resolve(__dirname,"../../Data/leaftapLogin.csv")
        let value = fs.readFileSync(csvFilePath,'utf-8')
        //console.log(value) // This will print data as it is in csv
        //TO PARSE THE CSV file's TEST DATA TO OBJECT
        parsedData = parse(value,{columns:true,skip_empty_lines:true})
        //console.log(parsedData)//This will print data as object
    })

    test.beforeEach('Login Functionality',async({page})=>{
        console.log("Before Each method")
        await page.goto('https://leaftaps.com/opentaps/control/main')
        await page.locator('#username').fill(parsedData[0].username)
        await page.locator('#password').fill(parsedData[0].password)
        await page.locator('.decorativeSubmit').click()
        await page.locator('text=CRM/SFA').click()
        await page.waitForTimeout(1000)
    })

    test('Create Lead',async({page})=>{
        console.log("Create Lead")
        await page.locator('//a[text()="Leads"]').click()
        await page.locator('//a[text()="Create Lead"]').click()
        await page.locator("#createLeadForm_companyName").fill(parsedData[0].companyname)
        await page.locator("input[id=createLeadForm_firstName]").fill(parsedData[0].forename)
        await page.locator("input[id='createLeadForm_lastName']").fill(parsedData[0].surname)
        await page.selectOption("#createLeadForm_dataSourceId",{label:parsedData[0].source})
        await page.selectOption("#createLeadForm_marketingCampaignId",{label:parsedData[0].marketingcampaign})
        let marketingCount=await page.locator("//select[@id='createLeadForm_marketingCampaignId']/option").count();
        //console.log("Marketing DropDown Count:"+marketingCount)
        console.log("Marketing DropDown Values are: ")
        for(let i=0;i<marketingCount;i++){
            console.log(await page.locator("//select[@id='createLeadForm_marketingCampaignId']/option").nth(i).innerText())
        }
        await page.selectOption("#createLeadForm_industryEnumId",{label:parsedData[0].industry})
        await page.selectOption("#createLeadForm_currencyUomId",{label:parsedData[0].currency})
        await page.selectOption("#createLeadForm_generalCountryGeoId",{label:parsedData[0].country})
        await page.selectOption("#createLeadForm_generalStateProvinceGeoId",{label:parsedData[0].state})
        let stateCount=await page.locator("//select[@id='createLeadForm_generalStateProvinceGeoId']/option").count();
        //console.log("State DropDown Count:"+stateCount)
        console.log("State DropDown Values are: ")
        for(let i=0;i<stateCount;i++){
            console.log(await page.locator("//select[@id='createLeadForm_generalStateProvinceGeoId']/option").nth(i).innerText())
        }
        await page.locator("//input[@value='Create Lead']").click()

    })

    test.afterEach('Test Status and results',async()=>{
        console.log("After Each Method")

    })

    test.afterAll('Close the connectivity',async()=>{
        console.log("After All Method")

    })
})