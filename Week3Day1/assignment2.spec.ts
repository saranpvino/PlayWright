import {test, expect } from "@playwright/test";

test("To do Assertions",async({page})=>{
    await page.goto("https://leafground.com/input.xhtml");
    await page.waitForTimeout(2000);
    
    //Locator based Assertions(Retry)
    await expect(page.locator('[disabled="disabled"]')).toBeDisabled();
    console.log("Text Box is disabled");

    await expect(page.locator('input[placeholder="Babu Manickam"]')).toBeEditable();
    console.log("Text Box is editable");
    await page.locator('input[placeholder="Babu Manickam"]').fill("Saranyadevi");
    
    //Soft Assertions
    //await expect.soft(page.locator('input[value="Chennai"]')).toBeDisabled();
    //console.log("Textbox is not disabled");

    await expect(page.locator('input[value="Chennai"]')).toBeEnabled();
    await page.locator('input[value="Chennai"]').fill("Bangalore");
    console.log("Textbox is enabled and filled with another value");
})