import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base-page';

export class GalleryPage extends BasePage {
  readonly galleryHeading: Locator;
  readonly subscribeLink: Locator;
  readonly menuButton: Locator;
  readonly placesLink: Locator;
  readonly peopleLink: Locator;
  readonly natureLink: Locator;
  readonly thingsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.subscribeLink = page.getByRole('link', { name: 'Subscribe for Updates on New Photos' });
    this.menuButton = page.getByRole('heading', { name: 'Menu' });
    this.placesLink = page.getByRole('link', { name: 'Places' });
    this.peopleLink = page.getByRole('link', { name: 'People', exact: true });
    this.natureLink = page.getByRole('link', { name: 'Nature' });
    this.thingsLink = page.getByRole('link', { name: 'Things' });
  }

  async expectGalleryHeading(name: string) {
    this.galleryHeading = this.page.getByRole('heading', { level: 1, name });
    await expect(this.galleryHeading).toBeVisible();
  }

  async expectURLPath(path: string) {
    await this.page.waitForURL(`**${path}**`);
  }

  async verifyGalleryItemCount(expectedCount: number) {
    const items = this.page.locator('dl');
    const count = await items.count();
    expect(count).toBe(expectedCount);
  }

  async verifyAllImagesLoaded() {
    const items = this.page.locator('button:has-text("Open image")');
    const count = await items.count();

    for (let i = 0; i < count; i++) {
      const item = items.nth(i);
      await item.scrollIntoViewIfNeeded();
      const img = item.locator('img');
      await expect(img).toBeVisible();
      
      const src = await img.getAttribute('src');
      expect(src).toBeTruthy();
    }
  }

  async openFirstPhoto() {
    const firstButton = this.page.locator('button:has-text("Open image")').first();
    await firstButton.click();
  }

  async openPhotoAtIndex(index: number) {
    const button = this.page.locator('button:has-text("Open image")').nth(index);
    await button.click();
  }

  async verifySubscribeLinkVisible() {
    await expect(this.subscribeLink).toBeVisible();
  }
}
