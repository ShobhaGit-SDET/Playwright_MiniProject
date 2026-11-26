import { test, expect } from '@playwright/test';
import { handleAlerts } from './alertHelper';

test('Handle alert, confirm, and prompt dialogs', async ({ page }) => {
  await handleAlerts(page, {
    simple: { action: 'accept' },
    confirm: { action: 'accept' },
    prompt: { action: 'accept', text: 'Playwright' },
  });

  await page.goto('https://demo.guru99.com/test/delete_customer.php');

  await page.click('input[name="cusid"]');
  await page.fill('input[name="cusid"]', '12345');
  await page.click('input[type="submit"]');

  await expect(page).toHaveURL(/delete_customer/);
});
