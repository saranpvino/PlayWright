import { RBI } from "./RBIInterface";

abstract class BaseBank implements RBI{

//unimplemented properties

 abstract accountNumber:number
 abstract ifsc_Code:string
 abstract branchName:string
    
 //implemented property
 accountType:string="savings"
   

 //unimplemented methods
  
 abstract rateofInterest():number

 //implemented methods

 accountOpen():void{

    console.log("know your customer details");
    
 }

deposit():void{

console.log("Amount is deposited");
        

}
    
withDrawal():void{

console.log("Amount is Withdrawan");

}


}

/* //Classes can only extend a single class.
class HDFC{

}
 */

//concrete class
class SBI extends BaseBank{
    accountNumber: number=120002346789
    ifsc_Code: string="SBI00 00023"
    branchName: string="Tnagar"

    rateofInterest(): number {
        return 8.2
    }


    
}


//create the object for SBI bank


let sbi=new SBI()

console.log(sbi.accountNumber)
console.log(sbi.accountType)
console.log(sbi.branchName)
console.log(sbi.ifsc_Code)
sbi.accountOpen()
sbi.deposit()
sbi.withDrawal()

//since we have return type, we should print inside the console.log
console.log(sbi.rateofInterest())