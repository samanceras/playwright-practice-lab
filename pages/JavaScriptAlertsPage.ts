import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class JavaScriptAlertsPage extends BasePage {
  protected readonly path = '/javascript_alerts';
  readonly result: Locator;

  constructor(page: Page) {
    super(page);
    this.result = page.locator('#result');
  }

  async triggerAlert(): Promise<void> {
    await this.page.getByRole('button', { name: 'Click for JS Alert' }).click();
  }

  async triggerConfirm(): Promise<void> {
    await this.page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  }

  async triggerPrompt(): Promise<void> {
    await this.page.getByRole('button', { name: 'Click for JS Prompt' }).click();
  }
}
