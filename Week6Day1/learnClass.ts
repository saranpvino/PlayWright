//class


class Browser{

//properties -> store the data

browserName:string="chrome"
browserVersion:number=160


//methods-> for actionables

launchUrl(){
    console.log("launch chrome browser");
    
}


//constructor-> special method, where this gets invoked first at the object creation
//default constructor

// constructor(){
// console.log("This is default constructor");

// }

//parameterized constructor
constructor(ver:number){
 console.log(this.browserVersion=ver)
  

}

}

//we need to crate an object to access the methods and properties of the class Browser
//syntax: new classname()

let br=new Browser(130)
console.log(br.browserName)
console.log(br.browserVersion)
br.launchUrl()