import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Routes } from '../enums/Routes';
import { LoginResult, User } from '../types';

export class LoginPage extends BasePage {
  private readonly usernameInput = this.locator('#user-name');
  private readonly passwordInput = this.locator('#password');
  private readonly loginButton = this.locator('#login-button');
  private readonly errorMessage = this.locator('[data-test="error"]');

  constructor(page: Page) {
    super(page);
  }

  get pageUrl(): string {
    return Routes.LOGIN;
  }

  async login(user: User): Promise<void> {
    const { username, password } = user;
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Returns a typed LoginResult union so tests can branch on outcome
  async getLoginResult(): Promise<LoginResult> {
    const isOnInventory = this.page.url().includes(Routes.INVENTORY);

    if (isOnInventory) {
      return { success: true };
    }

    const message = await this.errorMessage.textContent();
    return { success: false, errorMessage: message?.trim() ?? 'Unknown error' };
  }

  async isErrorVisible(): Promise<boolean> {
    return this.errorMessage.isVisible();
  }
}
