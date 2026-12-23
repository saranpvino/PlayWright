import { Payment } from "./toDoInterface1";

class  Upi implements Payment{
    pay(i:number){
        console.log("UPI",i)
    }
}
let upi = new Upi()
upi.pay(100)
class Creditcard implements Payment{
    pay(j:number){
        console.log("Creditcard",j)
    }

}
let creditCard = new Creditcard()
creditCard.pay(200)
class Netbanking implements Payment{
    pay(k:number){
       console.log("Netbanking",k) 
    }

}
let netBank = new Netbanking()
netBank.pay(300)
