import { Page } from '@playwright/test';
import { BasePage } from './base-page';
import { Routes } from '../enums/routes';
import { LoginResult, User } from '../types';

export class LoginPage extends BasePage {
  private readonly usernameInput = this.page.getByPlaceholder('Username');
  private readonly passwordInput = this.page.getByPlaceholder('Password');
  private readonly loginButton = this.page.getByRole('button', { name: 'Login' });
  private readonly errorMessage = this.page.getByTestId('error');
  
  constructor(page: Page) {
    super(page);
  }

  get pageUrl(): string {
    return Routes.LOGIN;
  }

  async login(user: User): Promise<void> {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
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
