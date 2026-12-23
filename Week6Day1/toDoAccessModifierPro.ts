import { mathProp } from "./toDoAccessModifier";
class mathPropChild extends mathProp{
    accessProtected(){
       this.div() // protected one
    }
}

let mathChild = new mathPropChild()
mathChild.accessProtected();