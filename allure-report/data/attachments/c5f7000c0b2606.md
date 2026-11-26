# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SamplePage.spec.ts >> Sample Page - HTML form and layout tests >> negative: invalid credentials shows invalid credentials error
- Location: tests\SamplePage.spec.ts:25:7

# Error details

```
Error: page.goto: net::ERR_FILE_NOT_FOUND at file:///C:/Users/SC67519/Desktop/Playwright_MiniProject/tests/testdata/SamplePage.html
Call log:
  - navigating to "file:///C:/Users/SC67519/Desktop/Playwright_MiniProject/tests/testdata/SamplePage.html", waiting until "domcontentloaded"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { SamplePage } from '../models/pages/SamplePage';
  3  | 
  4  | const sampleFile = `file://${process.cwd().replace(/\\/g, '/')}/tests/testdata/SamplePage.html`;
  5  | 
  6  | test.describe('Sample Page - HTML form and layout tests', () => {
  7  |   test.beforeEach(async ({ page }) => {
> 8  |     await page.goto(sampleFile, { waitUntil: 'domcontentloaded' });
     |                ^ Error: page.goto: net::ERR_FILE_NOT_FOUND at file:///C:/Users/SC67519/Desktop/Playwright_MiniProject/tests/testdata/SamplePage.html
  9  |   });
  10 | 
  11 |   test('positive: successful login with valid credentials', async ({ page }) => {
  12 |     const samplePage = new SamplePage(page);
  13 |     await samplePage.login('user', 'pass');
  14 |     await samplePage.checkLoginSuccess();
  15 |     await samplePage.verifyTableRows(2);
  16 |     await samplePage.verifyGreenBlueText();
  17 |   });
  18 | 
  19 |   test('negative: missing username and password shows validation', async ({ page }) => {
  20 |     const samplePage = new SamplePage(page);
  21 |     await samplePage.login('', '');
  22 |     await samplePage.checkLoginError('Username and password are required.');
  23 |   });
  24 | 
  25 |   test('negative: invalid credentials shows invalid credentials error', async ({ page }) => {
  26 |     const samplePage = new SamplePage(page);
  27 |     await samplePage.login('bad', 'creds');
  28 |     await samplePage.checkLoginError('Invalid credentials');
  29 |   });
  30 | 
  31 |   test('positive: verbose mode logs authentication events', async ({ page }) => {
  32 |     const samplePage = new SamplePage(page);
  33 |     await samplePage.enableVerbose();
  34 |     await samplePage.login('user', 'pass');
  35 |     await samplePage.checkLoginSuccess();
  36 |     await samplePage.expectVerboseLogContains('Authentication succeeded.');
  37 |   });
  38 | 
  39 |   test('negative: clear button resets fields and messages', async ({ page }) => {
  40 |     const samplePage = new SamplePage(page);
  41 |     await samplePage.login('bad', 'creds');
  42 |     await samplePage.checkLoginError('Invalid credentials');
  43 |     await samplePage.clearLogin();
  44 |     await expect(page.locator('#username-input')).toHaveValue('');
  45 |     await expect(page.locator('#password-input')).toHaveValue('');
  46 |     await expect(page.locator('#login-error')).toBeHidden();
  47 |   });
  48 | });
  49 | 
```