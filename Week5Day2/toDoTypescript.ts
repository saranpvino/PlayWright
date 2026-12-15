type paymentMethod ="UPI" | "CreditCard" | "PayPal"
function makePayment(PaymentMethod: paymentMethod ){
if(PaymentMethod === "UPI"){
    console.log("UPI Here");  
}else if (PaymentMethod === "CreditCard"){
    console.log("CreditCard Here");
}else{
    console.log("PayPal Here");
}
}
makePayment("UPI")
makePayment("PayPal")