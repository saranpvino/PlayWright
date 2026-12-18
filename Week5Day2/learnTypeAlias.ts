//type Alias-> allows us to create a custom name for a type using the type keyword
// 1. type union(|)
// 2. type intersection(&)


//union with let keyword

/* let loginDetails:string | number 
loginDetails="gauthami@gmail.com"
loginDetails=789367892
//loginDetails=true  (restricting the choice to number or string but boolean is not accepted)
console.log(loginDetails)//789367892 */


//type union with custom datatype "supportedBrowser"(user defined type)

/* type supportedBrowsers= "chrome"|"edge"|"webkit"|"firefox"

function invokeBrowser(browserName:supportedBrowsers){

if(browserName==="chrome"){
    console.log("client specific browser", browserName);
    
}else if(browserName==="edge"){
    console.log("client specific browser", browserName);
    
}else if(browserName==="webkit"){
    console.log("client specific browser", browserName);
    
}else if(browserName==="firefox"){
    console.log("client specific browser", browserName);
    
}else{
    console.log("invalid browser",browserName);
    
}

}

invokeBrowser('chrome')
//invokeBrowser('opera') //not allowed
 */

//intersection(&)

//intersection with built in types (string & number)

//let input:number & string  //never-not reachable code

//type intersection.

type UserCredentials={

    username:string
    password:string

}

type browserConfig={

    browserName:string
    browserVersion:number
    headless:boolean
}

//customerConfig is the user defined type of type intersection
type customerConfig= UserCredentials & browserConfig

let userConfig:customerConfig  ={

    headless:false,
    username:"demosalesmanager",
    password:"crmsfa",
    browserName:"chrome",
    browserVersion:140,
    

}

console.log(userConfig)
/* {
  headless: false,
  username: 'demosalesmanage',
  password: 'crmsfa',
  browserName: 'chrome',
  browserVersion: 140
} */
console.log(userConfig.username)//demosalesmanage