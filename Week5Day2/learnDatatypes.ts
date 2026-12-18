/* primitive datatypes

1. number
2. string
3. undefined
4. null
5. boolean
6. bigint

specific to typescript

7. any
8. unknown
9. never
10. tuple 

*/

//any  -> any is a type that allows a variable to hold any kind of value without type checking

/* let empId:any="SA120"  // similar to javascript behavior
empId=true
empId=123
empId=undefined
console.log(empId) */

//unknown- A type that can store any value, but requires type checking before performing operations on it

/* let data:unknown=1234
data=true
data="hello"

if(typeof data==="string"){
    console.log(data.toUpperCase())//HELLO
}

data=10

if(typeof data==="number"){
    console.log(data+10) //20
} */

//never - A function with a never return type will never complete normally by returning a value.

//1. function without parameter
/* function greet(){

    console.log("Welcome");    
}
greet() */


//2. function with parameters
/* function greet(name:string){

    console.log("Welcome ", name);
    
}

greet("Anbu") */


//3. function with return type string
/* function greet(name:string):string{

    //console.log("Welcome", name);
    return name
}
//greet("anbu")

console.log(greet("anbu")); */


//4. function with return type as void(means returns nothing)
/* function greet(name:string):void{

    console.log("Welcome", name);
    //(because of return type as void,we dont return anything)
    //return name
}
greet("anbu")
//console.log(greet("anbu")); */


//5. function with return as never :a function with a never return type will never complete normally by returning a value
/* function greet(name:string):never{
    console.log("Welcome", name);
    throw new Error('critical failure')
}
greet("anbu") */


//tuple- A tuple is an array with fixed positions and predefined types

//implicit
let arr=[1, "good", true]
arr[3]="undefined"
console.log(arr)

//explicit
let arr1:[boolean,string,number]=[true,"hello",123]
arr1.push("null")
console.log(arr1)//[ true, 'hello', 123 'null']
