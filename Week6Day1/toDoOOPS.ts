class Order{
    productName:string
    productId:string
    productPrice:number
    constructor(name:string,id:string,price:number){
        this.productName=name
        this.productId=id
        this.productPrice=price
        console.log(`Order created successfully for ${this.productName}`)
    }
    placeOrder(){
        console.log(`Order placed for ${this.productName} with order id ${this.productId}`)
    }

    cancelOrder(){
        console.log(`Order cancelled for ${this.productName}`)
    }
}

let order=new Order("iPhone 16","ORD123",85000)
order.placeOrder()
order.cancelOrder()

