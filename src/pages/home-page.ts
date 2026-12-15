import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base-page';

export class HomePage extends BasePage {
  readonly homeLink: Locator;
  readonly placesLink: Locator;
  readonly peopleLink: Locator;
  readonly natureLink: Locator;
  readonly thingsLink: Locator;
  readonly subscribeLink: Locator;
  readonly aboutMeLink: Locator;
  readonly menuButton: Locator;
  readonly siteTitle: Locator;
  readonly subscribeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.homeLink = page.getByRole('link', { name: 'Home' });
    this.placesLink = page.getByRole('link', { name: 'Places' });
    this.peopleLink = page.getByRole('link', { name: 'People', exact: true });
    this.natureLink = page.getByRole('link', { name: 'Nature' });
    this.thingsLink = page.getByRole('link', { name: 'Things' });
    this.subscribeLink = page.getByRole('link', { name: 'Subscribe', exact: true });
    this.aboutMeLink = page.getByRole('link', { name: 'About Me' });
    this.menuButton = page.getByRole('heading', { name: 'Menu' });
    this.siteTitle = page.getByRole('link', { name: 'Paul Grandjean Photography' });
    this.subscribeButton = page.getByRole('link', { name: 'Subscribe for Updates on New Photos' });
  }

  async goto() {
    await super.goto('https://paulgrandjeanphotography.com/');
    await this.closeAndAcceptCookies();
  }

  async verifyHomePageLoaded() {
    await expect(this.page.getByRole('heading', { level: 1, name: 'Home' })).toBeVisible();
    await expect(this.siteTitle).toBeVisible();
    await expect(this.menuButton).toBeVisible();
  }

  async verifyFeaturedPhotosVisible() {
    const photos = this.page.locator('main article button:has-text("Open image")');
    const count = await photos.count();
    
    for (let i = 0; i < Math.min(count, 6); i++) {
      const photo = photos.nth(i);
      await photo.scrollIntoViewIfNeeded();
      const img = photo.locator('img');
      await expect(img).toBeVisible();
    }
  }

  async clickPlaces() {
    await this.openMenuIfNeeded();
    await this.placesLink.click();
  }

  async clickPeople() {
    await this.openMenuIfNeeded();
    await this.peopleLink.click();
  }

  async clickNature() {
    await this.openMenuIfNeeded();
    await this.natureLink.click();
  }

  async clickThings() {
    await this.openMenuIfNeeded();
    await this.thingsLink.click();
  }

  async clickSubscribe() {
    await this.openMenuIfNeeded();
    await this.subscribeLink.click();
  }

  async clickAboutMe() {
    await this.openMenuIfNeeded();
    await this.aboutMeLink.click();
  }

  async clickHome() {
    await this.openMenuIfNeeded();
    await this.homeLink.click();
  }

  async clickSiteTitle() {
    await this.siteTitle.click();
  }

  async clickHeaderPhoto() {
    const headerImg = this.page.locator('banner a img').first();
    await headerImg.click();
  }

  async clickBrowserBack() {
    await this.page.goBack();
  }

  async clickBrowserForward() {
    await this.page.goForward();
  }

  async verifySubscribeButtonVisible() {
    await expect(this.subscribeButton).toBeVisible();
  }

  private async openMenuIfNeeded() {
    const isNarrow = (await this.page.viewportSize())?.width ?? 0 < 600;
    if (isNarrow && !(await this.homeLink.isVisible())) {
      await this.menuButton.click();
      await this.homeLink.waitFor({ state: 'visible' });
    }
  }
}
