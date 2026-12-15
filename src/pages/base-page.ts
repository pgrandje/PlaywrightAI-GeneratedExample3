import { Page, Locator } from '@playwright/test';

export class BasePage {
  constructor(readonly page: Page) {}

  async goto(url: string) {
    try {
      await this.page.goto(url, { waitUntil: 'load', timeout: 60000 });
    } catch (error) {
      await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    }
  }

  async closeAndAcceptCookies() {
    const closeButton = this.page.getByRole('button', { name: 'Close and accept' });
    if (await closeButton.isVisible({ timeout: 5000 })) {
      await closeButton.click({ timeout: 5000 });
    }
  }

  async expectURLContains(path: string) {
    await this.page.waitForURL(`**${path}**`);
  }
}
