//Access Modifier
export class EmployeeSignup{

//properties

public eName:string="Hari"
public eId:number=1234
//private readonly eSalary:number=50000
private eSalary:number=50000
protected ePhone:number=7654893765

static eEmail:string="info@testleaf.com"

//method
//by default it is public
printDetails(){

    console.log(`The employee details are ${this.eName} ${this.eId}`)
    
}

static update(){
    console.log("Employee details are updated");
    
}


//access the private property outside the class either public access or get/set method
/* public updateEmployee(){
    this.eSalary
    console.log(this.eSalary)
}  */


//use get method to read the property outside the class
public get readData(){
    return this.eSalary
}

//use set method to update the property outside the class
public set writeData(sal:number){
    this.eSalary=sal
} 

}

//object creation

let esign=new EmployeeSignup()
// console.log(esign.eName)
// console.log(esign.eId)
// esign.printDetails()
// esign.updateEmployee()
// console.log(esign.readData)  //50k
// esign.readData=57000  //ready only , esalary cannot be modified
esign.writeData=100000
console.log(esign.readData)//1lakh


//static method and properties can be accessed using class name

console.log(EmployeeSignup.eEmail);
EmployeeSignup.update()

/* info@testleaf.com
Employee details are updated */