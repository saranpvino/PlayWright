import {test} from "@playwright/test"

test('learn alerts',async ({page}) => {

await page.goto('https://www.leafground.com/alert.xhtml')

// registering the event listener page.on to handle the alert
// dialog is event
// page.on-> handles all the alerts occurs in the page
// page.once->handle only first occuring alert and stops listening

 /* page.on('dialog',async(alert)=>{

    let alertType=alert.type()
    console.log(alertType);
    
    let alertMessage=alert.message()
    console.log(alertMessage);

    // await alert.accept()  //accept all the alert
    // await alert.dismiss()  //dismiss all the alert

    if(alertType==="alert"){
        await alert.accept()
    }else if(alertType==="confirm")
        await alert.dismiss()
    else{
        await alert.accept("Saranya")
        }

}) */

//If we uncomment above listener and keep below lines of code alone then playwright will cancel all alerts by default
await page.locator('(//span[text()="Show"])[1]').click()
await page.locator('(//span[text()="Show"])[2]').click()
await page.locator('(//span[text()="Show"])[5]').click()
 
})

/* test('learn alerts with page.once',async ({page}) => {

await page.goto('https://www.leafground.com/alert.xhtml')

page.once('dialog',async(alert)=>{

    let alertType=alert.type()
    console.log(alertType);
    
    let alertMessage=alert.message()
    console.log(alertMessage);

    // await alert.accept()  //accept all the alert
    // await alert.dismiss()  //dismiss all the alert

    if(alertType==="alert"){
        await alert.accept()
    }else if(alertType==="confirm")
        await alert.dismiss()
    else{
        await alert.accept()
        }

})

await page.locator('(//span[text()="Show"])[1]').click()
await page.locator('(//span[text()="Show"])[2]').click()
await page.locator('(//span[text()="Show"])[5]').click()
 
}) */