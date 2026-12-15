import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base-page';

export class AboutPage extends BasePage {
  readonly aboutHeading: Locator;
  readonly subscribeLink: Locator;

  constructor(page: Page) {
    super(page);
    this.aboutHeading = page.getByRole('heading', { level: 1, name: 'About Me' });
    this.subscribeLink = page.getByRole('link', { name: 'Subscribe for Updates on New Photos' });
  }

  async expectAboutPageLoaded() {
    await expect(this.aboutHeading).toBeVisible();
    await this.page.waitForURL('**/about-2/**');
  }

  async verifyPhotoLoaded() {
    const photo = this.page.locator('article img').first();
    await expect(photo).toBeVisible();
  }

  async verifyContactInfo() {
    const contactInfo = this.page.locator('text=/503-939-1512|pgrandjephoto@gmail.com/');
    await expect(contactInfo.first()).toBeVisible();
  }

  async clickSubscribe() {
    await this.subscribeLink.click();
  }
}
