import { test, expect } from '../../fixtures/test';

test.describe('Checkboxes', () => {
  test.beforeEach(async ({ checkboxesPage }) => {
    await checkboxesPage.open();
  });

  test('page shows two checkboxes with default state', async ({ checkboxesPage }) => {
    await expect(checkboxesPage.checkboxes).toHaveCount(2);
    await expect(checkboxesPage.checkbox(0)).not.toBeChecked();
    await expect(checkboxesPage.checkbox(1)).toBeChecked();
  });

  test('user can check the first checkbox @smoke', async ({ checkboxesPage }) => {
    await checkboxesPage.check(0);
    await expect(checkboxesPage.checkbox(0)).toBeChecked();
  });

  test('user can uncheck the second checkbox', async ({ checkboxesPage }) => {
    await checkboxesPage.uncheck(1);
    await expect(checkboxesPage.checkbox(1)).not.toBeChecked();
  });
});
