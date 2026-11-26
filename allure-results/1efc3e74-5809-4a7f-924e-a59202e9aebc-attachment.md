# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authsetup.spec.ts >> Authentication Setup Tests >> Test2
- Location: tests\authsetup.spec.ts:23:9

# Error details

```
Error: Error reading storage state from /..//playwright/auth/test.json:
ENOENT: no such file or directory, open 'C:\playwright\auth\test.json'
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | test.describe('Authentication Setup Tests', () => {
  4  | 
  5  | //     test.use({ 
  6  |     
  7  | //     storageState: '/..//storagestate/auth.json'
  8  | 
  9  | // });
  10 | 
  11 |     test('should login and save storage state', async ({ page }) => {
  12 |         
  13 |         await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  14 | 
  15 |         await page.fill('input[name="username"]', process.env.OH_user || 'Admin');
  16 |         await page.fill('input[name="password"]', process.env.OH_pass || 'admin123'); 
  17 |         await page.click('button[type="submit"]');
  18 |         
  19 |         page.context().storageState({ path: '/..//playwright/auth/test.json' });
  20 |         expect(page.url()).toContain('/dashboard');
  21 |     });
  22 | 
  23 |     test('Test2', async ({ browser }) => {
  24 | 
> 25 |         const context = await browser.newContext({ storageState: '/..//playwright/auth/test.json' });
     |                         ^ Error: Error reading storage state from /..//playwright/auth/test.json:
  26 |         const page = await context.newPage();
  27 |         await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index'); 
  28 |         await expect(page).toHaveURL(/dashboard/);
  29 |         await context.close();
  30 |                         
  31 |     });
  32 | 
  33 |        
  34 | 
  35 | 
  36 | });
```