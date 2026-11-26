import {test, expect} from '@playwright/test';

test('OrangeHRM Login Test', async ({ page }) => {
  // Navigate to the OrangeHRM login page

  const appurl = process.env.APP_URL!;
  const username = process.env.OH_user!;
  const password = process.env.OH_pass!;

    //constant

    await page.goto(appurl);  

//     //Enter username and password

//     // await page.locator('input[name="username"]').fill(username);

//     await page.getByPlaceholder('Username').fill(username);

//    // await page.getByLabel('Username').fill(username);

//     await page.locator('input[name="password"]').fill(password);

//     await page.getByRole('button', { name: 'Login' }).click();

//     await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    //constants

    const dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
    const txtUsename = page.getByPlaceholder('Username');
    const txtPassword = page.getByPlaceholder('Password');
    const loginButton = page.getByRole('button', { name: 'Login' });    

    async function login(){

        await txtUsename.fill(username);
        await txtPassword.fill(password);
        await loginButton.click();  

    }

    await login();


});
