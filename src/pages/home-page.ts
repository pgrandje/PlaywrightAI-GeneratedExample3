import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';

export type MenuItem = 'Home' | 'Places' | 'People' | 'Nature' | 'Things' | 'Subscribe' | 'About Me';

export class HomePage extends BasePage {
  readonly heading: Locator;
  readonly siteTitle: Locator;
  readonly tagline: Locator;
  readonly headerPhoto: Locator;
  readonly headerPhotoLink: Locator;
  readonly skipToContentLink: Locator;
  readonly footerLink: Locator;
  readonly featuredGallery: Locator;
  readonly featuredPhotos: Locator;
  readonly placesLink: Locator;
  readonly peopleLink: Locator;
  readonly natureLink: Locator;
  readonly thingsLink: Locator;
  readonly menuLinks: Record<MenuItem, Locator>;
  readonly mobileMenu: Locator;
  readonly documentElement: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Home', exact: true });
    this.siteTitle = page.getByRole('link', { name: 'Paul Grandjean Photography' });
    this.tagline = page.getByRole('heading', { name: 'Travel, Nature, and Still Life Photography' });
    this.headerPhoto = page.getByRole('img', { name: 'Candle in a German Pub, Jonsdorf, Germany' });
    this.headerPhotoLink = page.getByRole('banner').getByRole('link', { name: 'Candle in a German Pub, Jonsdorf, Germany' });
    this.skipToContentLink = page.getByRole('link', { name: 'Skip to content' });
    this.footerLink = page.getByRole('link', { name: 'Blog at WordPress.com.' });
    this.featuredGallery = page.locator('.tiled-gallery');
    this.featuredPhotos = page.locator('.tiled-gallery img');
    this.placesLink = page.getByRole('link', { name: 'Places', exact: true });
    this.peopleLink = page.getByRole('link', { name: 'People', exact: true });
    this.natureLink = page.getByRole('link', { name: 'Nature', exact: true });
    this.thingsLink = page.getByRole('link', { name: 'Things', exact: true });
    const navigation = page.getByRole('navigation');
    this.mobileMenu = navigation.getByRole('heading', { name: 'Menu' });
    this.documentElement = page.locator('html');
    this.menuLinks = {
      Home: navigation.getByRole('link', { name: 'Home', exact: true }),
      Places: navigation.getByRole('link', { name: 'Places', exact: true }),
      People: navigation.getByRole('link', { name: 'People', exact: true }),
      Nature: navigation.getByRole('link', { name: 'Nature', exact: true }),
      Things: navigation.getByRole('link', { name: 'Things', exact: true }),
      Subscribe: navigation.getByRole('link', { name: 'Subscribe', exact: true }),
      'About Me': navigation.getByRole('link', { name: 'About Me', exact: true }),
    };
  }

  async clickPlaces(): Promise<void> {
    await this.placesLink.click();
  }

  async clickPeople(): Promise<void> {
    await this.peopleLink.click();
  }

  async clickNature(): Promise<void> {
    await this.natureLink.click();
  }

  async clickThings(): Promise<void> {
    await this.thingsLink.click();
  }

  async clickAboutMe(): Promise<void> {
    await this.menuLinks['About Me'].click();
  }

  async clickSubscribeMenu(): Promise<void> {
    await this.menuLinks.Subscribe.click();
  }

  async clickSiteTitle(): Promise<void> {
    await this.siteTitle.click();
  }

  async clickHeaderPhoto(): Promise<void> {
    await this.headerPhoto.click();
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  async goForward(): Promise<void> {
    await this.page.goForward();
  }

  async pressTab(): Promise<void> {
    await this.page.keyboard.press('Tab');
  }

  async pressShiftTab(): Promise<void> {
    await this.page.keyboard.press('Shift+Tab');
  }

  async pressEnter(): Promise<void> {
    await this.page.keyboard.press('Enter');
  }

  async selectMenuItem(name: MenuItem): Promise<void> {
    await this.menuLinks[name].click();
  }

  async toggleMobileMenu(): Promise<void> {
    await this.mobileMenu.click();
  }

  async openFeaturedPhoto(name: string): Promise<void> {
    await this.featuredGallery.getByRole('link', { name, exact: true }).click();
  }

  async verifyMenuItems(names: MenuItem[]): Promise<void> {
    for (const name of names) {
      await expect(this.menuLinks[name]).toBeVisible();
    }
  }

  async verifyMobileHomeLayout(width: number): Promise<void> {
    await expect(this.mobileMenu).toBeVisible();
    await expect(this.heading).toBeVisible();
    await expect(this.featuredGallery).toBeVisible();
    await expect(this.documentElement).toHaveJSProperty('scrollWidth', width);
  }

  async verifyMenuItemsHidden(names: MenuItem[]): Promise<void> {
    for (const name of names) {
      await expect(this.menuLinks[name]).not.toBeVisible();
    }
  }

  async verifyHomePageLoaded(title: string): Promise<void> {
    await expect(this.page).toHaveTitle(title);
    await expect(this.heading).toBeVisible();
    await expect(this.siteTitle).toBeVisible();
    await expect(this.tagline).toBeVisible();
    await expect(this.headerPhoto).toBeVisible();
    await expect(this.footerLink).toBeVisible();
  }

  async verifyFeaturedPhotosLoaded(expectedCount: number): Promise<void> {
    await expect(this.featuredPhotos).toHaveCount(expectedCount);
    for (let index = 0; index < expectedCount; index++) {
      const photo = this.featuredPhotos.nth(index);
      await photo.scrollIntoViewIfNeeded();
      await expect(photo).toBeVisible();
      await expect(photo).not.toHaveJSProperty('naturalWidth', 0);
    }
  }

  async verifySubscribeLink(path: string): Promise<void> {
    await expect(this.subscribeLink).toBeVisible();
    await expect(this.subscribeLink).toHaveAttribute('href', new RegExp(`${path}$`));
  }

  async verifyFeaturedPhotoViewerClosed(name: string, url: string): Promise<void> {
    await expect(this.nextSlide).not.toBeVisible();
    await expect(this.page).toHaveURL(url);
    await expect(this.heading).toBeVisible();
    await expect(this.featuredGallery.getByRole('link', { name, exact: true })).toBeVisible();
  }

  async verifyHeaderPhotoHasVisibleFocus(): Promise<void> {
    await this.verifyVisibleFocusUtility(this.headerPhotoLink);
  }

  async verifySiteTitleHasVisibleFocus(): Promise<void> {
    await this.verifyVisibleFocusUtility(this.siteTitle);
  }

  async verifySkipToContentHasVisibleFocus(): Promise<void> {
    await this.verifyVisibleFocusUtility(this.skipToContentLink);
  }

  async verifySkipToContentReached(url: string): Promise<void> {
    await expect(this.page).toHaveURL(`${url}#content`);
    await expect(this.featuredGallery.getByRole('button', { name: 'Open image in full-screen.' }).first()).toBeFocused();
  }

  private async verifyVisibleFocusUtility(locator: Locator): Promise<void> {
    await expect(locator).toBeFocused();
    await expect(locator).toBeVisible();
    await expect(locator).not.toHaveCSS('outline-style', 'none');
    await expect(locator).not.toHaveCSS('outline-width', '0px');
  }
}
