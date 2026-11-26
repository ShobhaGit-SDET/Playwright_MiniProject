import{test} from '@playwright/test';

test('Observe API request' , async ({ page }) => {
    
page.on('request', request => {
    console.log('Method:' , request.method());
    console.log('URL:' , request.url());
    console.log('..................');
  
     });
  await page.goto('https://jsonplaceholder.typicode.com/posts/12');
 
    });
