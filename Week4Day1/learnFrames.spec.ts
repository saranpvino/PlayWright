import { test } from "@playwright/test";

test("Learn Frames", async ({page}) => {
await page.goto("https://www.leafground.com/frame.xhtml")
await page.waitForTimeout(2000);

//returns the array of frames in the page
let allFrames=page.frames();
let frameCount=allFrames.length;//returns 5 instead of 4 frames which means main page is also considered as 1 frame(4+1)
console.log("Total number of frames in the page are: "+frameCount);

for(let i=0;i<frameCount;i++){
    //since there is no autowait feature for index based or frame object, use the below line
    await page.waitForLoadState('domcontentloaded');
    let frameName=allFrames[i].url();
    console.log("Frame name is: "+frameName);
}

//Approach 1: Handle the frame with index(RECOMMENDED IF LESS FRAMES)

//single frame with index 1
/* let frame1=allFrames[1];
await frame1.locator("#Click").click(); */

//nested frame with index 4(Directly go to inner frames)
/* let frame4=allFrames[4];
await frame4.locator("#Click").click(); */

//Approach 2: Handle frame using locator(RECOMMENDED FOR MORE FRAMES as it is having auto wait feature)

//Single frame
// await page.frameLocator("//iframe[@src='default.xhtml']").locator("#Click").click();

//Nested Frame(Go to Outer frame then to inner frames one by one)
// await page.frameLocator("//iframe[@src='page.xhtml']").frameLocator("//iframe[@src='framebutton.xhtml']").locator("#Click").click();

//Approach 3: Handle frame using Frame Object(LEAST USED) that can be either name or url.

//Single frame
//Direct Clicking(instead of url, we can go with name too)
//await page.frame({url: "https://www.leafground.com/default.xhtml"})?.locator("#Click").click();

//with frame ref(instead of url, we can go with name too)
let frameRef=page.frame({url: "https://www.leafground.com/default.xhtml"});
//when u click . to get locator(), ? will be appeared automatically.
frameRef?.locator("#Click").click();

//Nested Frame(Directly go to inner frames)(instead of url, we can go with name too)
let nestedFrameRef=page.frame({url: "https://www.leafground.com/framebutton.xhtml"});
nestedFrameRef?.locator("#Click").click();
})