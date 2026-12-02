import { test, expect } from '../../fixtures/test';

/**
 * Seed test used by the Playwright Test Agents (planner / generator / healer).
 * It boots the same fixtures and baseURL the real suite uses, so generated tests
 * start from the project's conventions instead of from a blank page.
 */
test.describe('Seed', () => {
  test('seed', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Welcome to the-internet' })).toBeVisible();
  });
});
