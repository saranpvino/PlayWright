abstract class WrapperMethod{

    //properties

    //implemented property
    browserName:string="firefox"

    //unmplemented property
    abstract browserVersion:number


    //methods

    //implemented method
    alert(){
        console.log("Handle all the alerts in the page");
        
    }

    //unimplemented method

    abstract snap():void


}

//object creation for abstract class
//new WrapperMethod()//Cannot create an instance of an abstract class 

class Concrete extends WrapperMethod{

    browserVersion: number=150

    snap(): void {
        console.log("snap is captured");
        
    }
   
}

let con=new Concrete()
console.log(con.browserName)

console.log(con.browserVersion)

con.alert()

con.snap()