/* load url
enter the credentials
click on login Button */


import {Page,chromium} from "@playwright/test"

class LoginPage{

//property
page:Page


//to pass page reference

constructor(tpage:Page){  //tpage is parameter
this.page=tpage

}

async loadUrl(url:string){

    await this.page.goto(url)

}

async enterCredentials(username:string,password:string){

    await this.page.locator('#username').fill(username)
    await this.page.locator('#password').fill(password)

}

async clickonLoginButton(){

 await this.page.locator('.decorativeSubmit').click()
}

async closeBrowser(){

    await this.page.close()
}


}

//launch browser through instance

async function doLogin(){

let browser=await chromium.launch({headless:false})
let context=await browser.newContext()
let page=await context.newPage()


//object to access methods

let lp=new LoginPage(page) //page sent as an argument to constructor

await lp.loadUrl("https://leaftaps.com/opentaps/control/main")
await lp.enterCredentials("democsr2","crmsfa")
await lp.clickonLoginButton()
await lp.closeBrowser()
}

doLogin()