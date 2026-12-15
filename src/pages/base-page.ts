import { Page, Locator } from '@playwright/test';

export class BasePage {
  constructor(readonly page: Page) {}

  async goto(url: string) {
    await this.page.goto(url);
  }

  async closeAndAcceptCookies() {
    const closeButton = this.page.getByRole('button', { name: 'Close and accept' });
    if (await closeButton.isVisible()) {
      await closeButton.click();
    }
  }

  async expectURLContains(path: string) {
    await this.page.waitForURL(`**${path}**`);
  }
}
