//accessmodifierPro

//extends keyword is used to inherit the properties from the parent class EmployeeSignUp to 
// child class HR

import { EmployeeSignup } from "./learnAccessModifier"

class HR extends EmployeeSignup{


    empUpdate(){
    console.log(this.ePhone)

    }
}

let hr=new HR()
console.log(hr.eId)
console.log(hr.eName)
hr.printDetails()
hr.empUpdate()