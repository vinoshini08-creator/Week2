

import {test,chromium,webkit} from "@playwright/test";


test('launch Redbus', async () => { // starts test and allows await due to every method has promise
   let edgeInstance = await chromium.launch({ 
    headless: false,channel: 'msedge'}); // opens edge and waits until launched
   let edgeContext = await edgeInstance.newContext(); // creates a separate browser session
   let page = await edgeContext.newPage(); // opens a new browser tab
   await page.goto('https://www.redbus.in/'); // opens redbus and waits for loading
   console.log(await page.title()); // this method has a promise so used await
   console.log(page.url());
}); 


test('launch flipkart',async()=>{
   let webkitInstance=await webkit.launch({headless:false, channel:'webkit'});
   let webkitContext= await webkitInstance.newContext();
   let page=await webkitContext.newPage();
           await page.goto('https://www.flipkart.com/')
           console.log(await page.title());
           console.log( page.url());
})