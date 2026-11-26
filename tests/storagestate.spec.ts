import { promises as fs } from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';
import { OrangeHRMLoginPage } from '../models/pages/OrangeHRMLoginPage';
import { OrangeHRMDashboardPage } from '../models/pages/OrangeHRMDashboardPage';

test.describe.configure({ mode: 'serial' });

const authFile = path.resolve('playwright', '.auth', 'orangehrm.json');

test('logs in and saves storage state', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const loginPage = new OrangeHRMLoginPage(page);
  const dashboardPage = new OrangeHRMDashboardPage(page);

  await loginPage.loginAndWaitForDashboard(
    process.env.OH_user || 'Admin',
    process.env.OH_pass || 'admin123'
  );

  await dashboardPage.assertDashboardVisible();

  await fs.mkdir(path.dirname(authFile), { recursive: true });
  await context.storageState({ path: authFile });
  await context.close();
});

test('uses the saved storage state to access the dashboard', async ({ browser }) => {
  const context = await browser.newContext({ storageState: authFile });
  const page = await context.newPage();
  const dashboardPage = new OrangeHRMDashboardPage(page);
  const loginPage = new OrangeHRMLoginPage(page);

  await page.goto(new URL('/web/index.php/dashboard/index', OrangeHRMLoginPage.baseURL).toString(), {
    waitUntil: 'domcontentloaded'
    
  });

  await expect(page).toHaveURL(/\/dashboard\//);
  await dashboardPage.assertDashboardVisible();
  await loginPage.goto();
  await expect(page).toHaveURL(/\/dashboard\//);
  await context.close();
});