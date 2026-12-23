import { BasePage } from "./learnMethodOverride"

class child extends BasePage{

    login(){

        console.log("login with user credentials");
        //super is the keyword used for parent method implementation

        //super.login()//login with Admin credentials
    }
}


let ch=new child()
ch.login()