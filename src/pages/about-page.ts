import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';

export class AboutPage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'About Me', exact: true });
  }

  async verifyAboutPageLoaded(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${path}$`));
    await expect(this.heading).toBeVisible();
  }
}
