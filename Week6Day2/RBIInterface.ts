//interface

export interface RBI{

    //properties(only umimplemented)

    //accountNumber:number=12346 //An interface property cannot have an initializer

    accountNumber:number
    accountType:string
    ifsc_Code:string
    branchName:string

    //methods(only umimplemented)

    accountOpen():void
    deposit():void
    withDrawal():void
    rateofInterest():number

}