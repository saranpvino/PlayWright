import { PageRules } from "./toDoInterface2";

abstract class BasePage{
  waitForPageLoad(){
  console.log("Page Loading...")
  }
  getPageTitle(){
  console.log("Getting Title of Page...")
  }
}
class LoginPage extends BasePage implements PageRules{
  verifyPage():void{
    console.log("Login Page Verified"); 
  }
  enterUsername(){
    console.log("Entered Uname"); 
  }
  enterPassword(){
    console.log("Entered Pwd"); 
  }
  clickLogin(){
    console.log("Clicked Login"); 
  }
}
class ProductPage extends BasePage implements PageRules{
  verifyPage():void{
      console.log("Product Page Verified"); 
  }
  searchProduct(){
    console.log("Searched Product"); 
  }
  addToCart(){
    console.log("Added To Cart"); 
  }
}

let login=new LoginPage()
login.waitForPageLoad();
login.verifyPage()
login.enterUsername()
login.enterPassword()
login.clickLogin()
login.getPageTitle()