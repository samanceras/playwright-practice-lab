import { test, expect } from '../../fixtures/test';

test.describe('JavaScript alerts', () => {
  test.beforeEach(async ({ alertsPage }) => {
    await alertsPage.open();
  });

  test('user can accept a JS alert', async ({ alertsPage, page }) => {
    page.once('dialog', (dialog) => dialog.accept());
    await alertsPage.triggerAlert();
    await expect(alertsPage.result).toHaveText('You successfully clicked an alert');
  });

  test('user can dismiss a JS confirm', async ({ alertsPage, page }) => {
    page.once('dialog', (dialog) => dialog.dismiss());
    await alertsPage.triggerConfirm();
    await expect(alertsPage.result).toHaveText('You clicked: Cancel');
  });

  test('user can type into a JS prompt', async ({ alertsPage, page }) => {
    const text = 'Playwright';
    page.once('dialog', (dialog) => dialog.accept(text));
    await alertsPage.triggerPrompt();
    await expect(alertsPage.result).toHaveText(`You entered: ${text}`);
  });
});
