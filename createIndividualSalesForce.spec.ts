import{test,expect} from "@playwright/test";

test('Create salseforce lead', async ({page})=>{

   await page.goto('https://login.salesforce.com/');
   await page.getByLabel('Email', {exact:true}).fill('vinoshini08@gmail.com');
   await page.getByRole('button',{name:'Continue'}).click();
   await page.locator('//input[@name="password"]').fill('Welcome@123');
   await page.getByRole('button',{name:'Log in'}).click();
   await page.getByRole('button',{name:'App Launcher'}).click();
   await page.getByRole('button',{name:'View All Applications'}).click();
   await page.getByRole('link',{name:'Individuals',exact:true}).click();
   await page.getByRole('button',{name:'Individuals List'}).click(); 
   await page.getByText('New Individual',{exact:true}).click(); 
   await page.getByLabel('Last Name', {exact:true}).fill('Yakoolam');
   await page.getByRole('button',{name:'Save'}).click();
   await expect(page.getByRole('heading',{name:'Individual Yakoolam'})).toBeVisible(); 

})
