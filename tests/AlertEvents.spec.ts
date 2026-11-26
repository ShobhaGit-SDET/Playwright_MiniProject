import {test,expect} from '@playwright/test';
import { handleAlerts } from './utils/alertHelper';

test('Alerts Example' , async ({page}) => {

    const url = 'file:///C:/Users/SC67519/Tests/SamplePage%2023.html';
    await page.goto(url);

    
   await page.waitForTimeout(1000);
   await expect(page).toHaveTitle(/Wallchart/);
   console.log("Page title is : " + await page.title());

   await page.waitForTimeout(1000);

   //page.on(eventname,callback));     //Syntax

   page.once('dialog', async dialog => {
    console.log("dailog type is : " + dialog.type());   //Simple
    console.log("dailog message is : " + dialog.message()); 
    await page.waitForTimeout(1000);  //Simple
    await dialog.accept();   //Accept for Ok and Cancel for Dismiss
   });


  await page.dblclick('#salert');
   console.log("Event Handeled for Simple Alert");
   await page.waitForTimeout(1000);

    page.once('dialog', async dialog => {
    console.log("dailog type is : " + dialog.type());   //Simple
    console.log("dailog message is : " + dialog.message()); 
    await page.waitForTimeout(1000);  //Simple
    await dialog.dismiss();   //Accept for Ok and Cancel for Dismiss
   });

   await page.dblclick('#calert');
   console.log("Event Handeled for Confirm Alert");


      page.once('dialog', async dialog => {
    console.log("dailog type is : " + dialog.type());   //Simple
    console.log("dailog message is : " + dialog.message()); 
    await page.waitForTimeout(4000);  //Simple
    await dialog.accept("Shobha");
   });

   await page.dblclick('#palert');
   console.log("Event Handeled for Prompt Alert");

await page.close(); 
  
});