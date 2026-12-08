import{test,expect} from "@playwright/test"

test('To do Mutliple Windows Handling',async({page,context})=>{
    await page.goto("http://leaftaps.com/opentaps/control/main");
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='username']").fill("Demosalesmanager");
    await page.locator("//input[@id='password']").fill("crmsfa");
    await page.locator("//input[@class='decorativeSubmit']").click();
    await page.locator("//a/img").click();
    await page.waitForTimeout(2000);
    await page.locator("//a[text()='Leads']").click();
    await page.locator("//a[contains(text(),'Merge Leads')]").click();
    
    //Register event and create promise
    let parentWin = context.waitForEvent('page');

    await page.getByRole('img',{name:'Lookup'}).nth(0).click();
    //resolve promise for first child window
    let childWin1 = await parentWin;
    //console.log(childWin1.url());
    childWin1.waitForTimeout(10000)
    childWin1.waitForLoadState('domcontentloaded')
    childWin1.locator("//td[contains(@class,'partyId')]//a").nth(1).click();

    //page.bringToFront();

    await page.getByRole('img',{name:'Lookup'}).nth(1).click();
    //resolve promise for first child window
    let childWin2 = await parentWin;
    //console.log(childWin2.url());
    childWin2.waitForTimeout(10000)
    childWin2.waitForLoadState('domcontentloaded')
    childWin2.locator("//td[contains(@class,'partyId')]//a").nth(2).click();

    //page.bringToFront();

    //Alert
    page.on('dialog',async(alert)=>{
        console.log("Alert Message : ",alert.message())
        alert.accept()
    })
    await page.waitForTimeout(10000)
    await page.locator("//a[text()='Merge']").click();
    await page.waitForTimeout(30000)

    //Generic Assertion(Non Retry)
    let pageTitle=await page.title();
    console.log("Page Title: ",pageTitle)
    expect(pageTitle).toBe('View Lead | opentaps CRM');

})