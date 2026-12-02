import { test, expect } from '../../fixtures/test';
import { invalidLoginCases, validUser } from '../../test-data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('user can log in with valid credentials @smoke', async ({
    loginPage,
    secureAreaPage,
    page,
  }) => {
    await loginPage.login(validUser.username, validUser.password);

    await expect(page).toHaveURL(/\/secure$/);
    await expect(secureAreaPage.heading).toBeVisible();
    await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');
  });

  test('user can log out after logging in', async ({ loginPage, secureAreaPage, page }) => {
    await loginPage.login(validUser.username, validUser.password);
    await secureAreaPage.logout();

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.flashMessage).toContainText('You logged out of the secure area!');
  });

  for (const scenario of invalidLoginCases) {
    test(`login is rejected with ${scenario.name}`, async ({ loginPage, page }) => {
      await loginPage.login(scenario.username, scenario.password);

      await expect(page).toHaveURL(/\/login$/);
      await expect(loginPage.flashMessage).toContainText(scenario.expectedMessage);
    });
  }
});
