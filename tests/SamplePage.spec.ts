import { test, expect } from '@playwright/test';
import { SamplePage } from '../models/pages/SamplePage';

const sampleFile = `file://${process.cwd().replace(/\\/g, '/')}/tests/testdata/SamplePage.html`;

test.describe('Sample Page - HTML form and layout tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(sampleFile, { waitUntil: 'domcontentloaded' });
  });

  test('positive: successful login with valid credentials', async ({ page }) => {
    const samplePage = new SamplePage(page);
    await samplePage.login('user', 'pass');
    await samplePage.checkLoginSuccess();
    await samplePage.verifyTableRows(2);
    await samplePage.verifyGreenBlueText();
  });

  test('negative: missing username and password shows validation', async ({ page }) => {
    const samplePage = new SamplePage(page);
    await samplePage.login('', '');
    await samplePage.checkLoginError('Username and password are required.');
  });

  test('negative: invalid credentials shows invalid credentials error', async ({ page }) => {
    const samplePage = new SamplePage(page);
    await samplePage.login('bad', 'creds');
    await samplePage.checkLoginError('Invalid credentials');
  });

  test('positive: verbose mode logs authentication events', async ({ page }) => {
    const samplePage = new SamplePage(page);
    await samplePage.enableVerbose();
    await samplePage.login('user', 'pass');
    await samplePage.checkLoginSuccess();
    await samplePage.expectVerboseLogContains('Authentication succeeded.');
  });

  test('negative: clear button resets fields and messages', async ({ page }) => {
    const samplePage = new SamplePage(page);
    await samplePage.login('bad', 'creds');
    await samplePage.checkLoginError('Invalid credentials');
    await samplePage.clearLogin();
    await expect(page.locator('#username-input')).toHaveValue('');
    await expect(page.locator('#password-input')).toHaveValue('');
    await expect(page.locator('#login-error')).toBeHidden();
  });
});
