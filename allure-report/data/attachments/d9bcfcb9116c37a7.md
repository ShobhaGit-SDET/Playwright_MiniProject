# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Orangehrm.spec.ts >> OrangeHRM Login Test
- Location: tests\Orangehrm.spec.ts:3:5

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for getByLabel('Username')

```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | test('OrangeHRM Login Test', async ({ page }) => {
  4  |   // Navigate to the OrangeHRM login page
  5  | 
  6  |   const url = 'https://opensource-demo.orangehrmlive.com/';
  7  | 
  8  |     //constant
  9  | 
  10 |   const username = "Admin";
  11 |   const password = "admin123";
  12 | 
  13 |     await page.goto(url);  
  14 | 
  15 |     //Enter username and password
  16 | 
  17 |     // await page.locator('input[name="username"]').fill(username);
  18 | 
  19 |     // await page.getByPlaceholder('Username').fill(username);
  20 | 
> 21 |     await page.getByLabel('Username').fill(username);
     |                                       ^ Error: locator.fill: Target page, context or browser has been closed
  22 | 
  23 |     await page.locator('input[name="password"]').fill(password);
  24 | 
  25 |     await page.getByRole('button', { name: 'Login' }).click();
  26 | 
  27 |     await expect(page).toHaveTitle(/OrangeHRM/);
  28 | });
  29 | 
```