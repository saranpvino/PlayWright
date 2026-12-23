class BrowserDetails {
    browserName:string="Chrome"
    broswerVersion:number=167
    openURL(){
        console.log("Open URL: Base Method")
    }
    closeBrowser(){
        console.log("Close Broswer: Base Method")
    }
    navigateBack(){
        console.log("Navigate Back: Base Method") 
    }
}

class Chrome extends BrowserDetails{
    openIncognito(){

    }
    clearCache(){

    }
    openURL(){
        console.log("Open URL: Overrided Method")
    }
}

class Edge extends BrowserDetails{
    takeSnap(){

    }
    clearCookies(){

    }
    navigateBack(){
       console.log("Navigate Back:Over rided") 
    }
}

class Safari extends BrowserDetails{
    readerMode(){

    }
    fullScreenMode(){

    }
    closeBrowser(){
        console.log("Close Broswer: Overrided Method")
    }

}

let chrome=new Chrome()
chrome.openURL()
let edge=new Edge()
edge.navigateBack()
let safari=new Safari()
safari.closeBrowser()