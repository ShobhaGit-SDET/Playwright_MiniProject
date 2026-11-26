import {test, expect} from '@playwright/test';

test('Handle new Tab', async ({ context , page }) => {
  // Set URL and navigate
  const url = "https://demoqa.com/links";
  await page.goto(url);
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.waitForTimeout(3000);
  expect(page).toHaveTitle(/demoqa/i);

  const [newTab] = await Promise.all([
  context.waitForEvent('page'),
  page.click("#simpleLink") ]);

  newTab.waitForLoadState();
  console.log("new tab Url:" , newTab.url());

  expect(newTab.url()).toContain('demoqa.com');

  await page.waitForTimeout(3000);

  //await newTab.close();

  await page.bringToFront();

  await page.close();
});