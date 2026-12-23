export class mathProp {
    public add(){
        console.log("Adding Numbers");    
    }
    private sub(){
        console.log("Subtracting Numbers");        
    }
    protected div(){
        console.log("Dividing Numbers");       
    }
    public get accessPrivate(){
        return this.sub();
    }
} 
let math = new mathProp()
math.add();
math.accessPrivate;
