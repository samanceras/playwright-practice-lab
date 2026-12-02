import { test, expect } from '../../fixtures/test';

test.describe('Dynamic loading', () => {
  test('hidden element is shown after loading finishes', async ({ dynamicLoadingPage }) => {
    await dynamicLoadingPage.open();
    await dynamicLoadingPage.start();

    // Web-first assertions wait automatically: no hard-coded sleeps needed.
    await expect(dynamicLoadingPage.loadingIndicator).toBeHidden({ timeout: 15_000 });
    await expect(dynamicLoadingPage.finishText).toHaveText('Hello World!');
  });
});
