import { test, expect } from '../../fixtures/test';

test.describe('Dropdown', () => {
  for (const option of [
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
  ]) {
    test(`user can select ${option.label}`, async ({ dropdownPage }) => {
      await dropdownPage.open();
      await dropdownPage.selectByLabel(option.label);
      await expect(dropdownPage.dropdown).toHaveValue(option.value);
    });
  }
});
