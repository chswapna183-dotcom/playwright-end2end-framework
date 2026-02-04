import { test, expect } from '../../fixtures/ui.fixtures';

test.describe('UI - Login', () => {
  test('user can login successfully', async ({ env, loginPage, homePage, page }) => {
    await test.step('Open login page', async () => {
      await loginPage.open();
    });

    await test.step('Login with valid credentials', async () => {
      await loginPage.login(env.ui.credentials.username, env.ui.credentials.password);
    });

    await test.step('Verify inventory page is visible', async () => {
      await expect(page).toHaveURL(/inventory\.html/);
      await homePage.expectLoaded();
    });
  });

  test('shows error for invalid credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('invalid_user', 'invalid_password');
    await loginPage.expectLoginError();
  });
});

