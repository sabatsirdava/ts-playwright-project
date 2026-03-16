import { test, expect } from '../src/fixtures';
import { users } from '../test-data/users';
import { UserType } from '../src/enums/UserType';
import { Routes } from '../src/enums/Routes';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test('standard user can log in successfully', async ({ loginPage }) => {
    await loginPage.login(users[UserType.STANDARD]);

    const result = await loginPage.getLoginResult();

    expect(result.success).toBe(true);
  });

  test('after login, user lands on the inventory page', async ({ loginPage, page }) => {
    await loginPage.login(users[UserType.STANDARD]);

    expect(page.url()).toContain(Routes.INVENTORY);
  });

  test('locked user sees an error message', async ({ loginPage }) => {
    await loginPage.login(users[UserType.LOCKED]);

    const result = await loginPage.getLoginResult();

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errorMessage).toContain('locked out');
    }
  });

  test('wrong password shows an error', async ({ loginPage }) => {
    await loginPage.login({ ...users[UserType.STANDARD], password: 'wrong' });

    expect(await loginPage.isErrorVisible()).toBe(true);
  });

  test('empty credentials show an error', async ({ loginPage }) => {
    await loginPage.login({ ...users[UserType.STANDARD], username: '', password: '' });

    expect(await loginPage.isErrorVisible()).toBe(true);
  });
});
