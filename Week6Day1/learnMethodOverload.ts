class Launch{

//method signature
/* loadApplication(url:string,title:string):void
loadApplication(url:string):void */

loadApplication(url:string,title?:string):void{

if(title){
    console.log(`the title of the page is ${title}`);
    
}else{
    console.log(`the url of the page is ${url}`);
}

}

}

let nw=new Launch()
nw.loadApplication("www.tesleaf.com")
nw.loadApplication("www.tesleaf.com","LeafTaps")

/* the url of the page is www.tesleaf.com
the title of the page is LeafTaps */