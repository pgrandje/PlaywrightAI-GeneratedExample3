import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';

export class PeoplePage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'People', exact: true });
  }

  async verifyPeoplePageLoaded(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${path}$`));
    await expect(this.heading).toBeVisible();
  }

  async verifyPeopleGalleryAccessible(): Promise<void> {
    await expect(this.firstPhoto).toBeVisible();
    await expect(this.firstPhoto.getByRole('img')).toBeVisible();
  }
}
