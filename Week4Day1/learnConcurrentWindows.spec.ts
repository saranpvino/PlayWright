//concurrent approach

import {test} from "@playwright/test"


test('Learn Windows(concurrent browsers/multiple windows) Handling',async ({page,context}) => {

await page.goto('https://www.leafground.com/window.xhtml')

//register the listener

let [newPage]=await Promise.all([context.waitForEvent('page'),page.locator('(//button[@type="button"])[2]').click()])
   
//Array destructuring[newPage,undefined]

//allpages (array of pages)=> mp->0,childpage1->1,childpage2->2
let allPages=newPage.context().pages()
//console.log(allPages);

//context()-> browser context of the page
//pages()-> returns all the pages in the context

//to find the number of pages
let pageCount=allPages.length
console.log("Number of Pages: ",pageCount);//3

//switching between the pages, we can use for loop.

let web:any
let table:any

for(let i=0;i<pageCount;i++){

await page.waitForLoadState('domcontentloaded')

let pageTitle=await allPages[i].title()
console.log(pageTitle);

if(pageTitle==="Web Table"){

web=allPages[i]

await web.locator('[placeholder="Search"]').fill('canada')

} else if(pageTitle==="Dashboard"){

table=allPages[i]

await table.locator('[id="email"]').fill("saranpvino@gmail.com")
}

}

/* Window
Web Table
Dashboard */

})