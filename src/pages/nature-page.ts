import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';

export class NaturePage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Nature', exact: true });
  }

  async verifyNaturePageLoaded(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${path}$`));
    await expect(this.heading).toBeVisible();
  }
}
