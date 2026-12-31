import {test} from '@playwright/test'

test('Tools_QA', async({page}) => {
    await page.goto("https://demoqa.com/");
    await page.waitForTimeout(3000);
   // await.page.locator("     ");
   console.log ("Testing the stash");
   

})
