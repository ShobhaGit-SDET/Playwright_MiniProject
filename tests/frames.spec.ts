import {test, expect} from '@playwright/test';

test('Frame Handling Test', async ({ page }) => {
const url = "https://demoqa.com/frames";
await page.goto(url);
await page.waitForTimeout(3000);
await expect(page).toHaveTitle(/demo/i);

//access frame by name or selector

const frame1 = page.frame({ name: 'frame1' });

if (frame1) {
    const frame1Heading = await frame1.locator('#sampleHeading').textContent();
    console.log('Frame 1 Heading:', frame1Heading?.trim());
    expect(frame1Heading?.trim()).toBe('This is a sample page');
}

});
