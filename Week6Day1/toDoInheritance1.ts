import test from "@playwright/test";

class Webcomponent{
    constructor(){
        let selector:string
        console.log("Initializing constructor...")
    }
    click(){
        console.log("Simulating a Click")
    }
    focus(){
        console.log("Simulating a focus")
    }
}

class Button extends Webcomponent{
    click(){
        console.log("Override Simulating a Click with buttons")
        super.click();
    }
}

class Textinput extends Webcomponent{
        value: string="";
    enterText(text:string){
        console.log(this.value = text)
    }
}

function testComponents(){
    let btn=new Button()
    btn.click()
    let txtIp=new Textinput()
    txtIp.enterText("Hi")
}
testComponents()