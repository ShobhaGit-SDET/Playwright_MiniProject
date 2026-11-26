import { expect, Locator, Page } from '@playwright/test';

export class SamplePage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly clearButton: Locator;
  readonly verboseCheckbox: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;
  readonly verboseLog: Locator;
  readonly tableRows: Locator;
  readonly greenBlueText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username-input');
    this.passwordInput = page.locator('#password-input');
    this.loginButton = page.locator('#login-button');
    this.clearButton = page.locator('#clear-button');
    this.verboseCheckbox = page.locator('#verbose-checkbox');
    this.errorMessage = page.locator('#login-error');
    this.successMessage = page.locator('#login-success');
    this.verboseLog = page.locator('#verbose-log div');
    this.tableRows = page.locator('#sample-table tbody tr');
    this.greenBlueText = page.locator('text=Green-and-Blue');
  }

  async goto(): Promise<void> {
    const path = 'tests/testdata/SamplePage.html';
    await this.page.goto(`file://${process.cwd().replace(/\\/g, '/')}/${path}`);
    await expect(this.usernameInput).toBeVisible({ timeout: 15000 });
    await expect(this.loginButton).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async checkLoginSuccess(): Promise<void> {
    await expect(this.successMessage).toHaveText('Login successful', { timeout: 10000 });
    await expect(this.successMessage).toBeVisible();
  }

  async checkLoginError(message: string): Promise<void> {
    await expect(this.errorMessage).toHaveText(message, { timeout: 10000 });
    await expect(this.errorMessage).toBeVisible();
  }

  async clearLogin(): Promise<void> {
    await this.clearButton.click();
  }

  async enableVerbose(): Promise<void> {
    await this.verboseCheckbox.check();
  }

  async expectVerboseLogContains(text: string): Promise<void> {
    await expect(this.verboseLog).toContainText(text, { timeout: 10000 });
  }

  async verifyTableRows(expectedCount: number): Promise<void> {
    await expect(this.tableRows).toHaveCount(expectedCount);
  }

  async verifyGreenBlueText(): Promise<void> {
    await expect(this.greenBlueText).toBeVisible();
  }
}
