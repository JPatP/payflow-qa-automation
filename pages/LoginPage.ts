import { Locator, Page, expect } from '@playwright/test';

// Encapsulates the Sauce Demo login page interactions for Playwright tests.
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // Keep element locators centralized so UI selector changes only require one update.
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  // Uses the application's base URL as configured in the Playwright setup.
  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  // Fills both credentials and submits the login form.
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Waits for an inline login error to appear and verifies the expected message text.
  async expectErrorContaining(text: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(text);
  }
}