import { expect, Locator, Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly cookieAcceptButton: Locator;
  readonly galleryEntries: Locator;
  readonly subscribeLink: Locator;
  readonly pageHeading: Locator;
  readonly firstPhoto: Locator;
  readonly previousSlide: Locator;
  readonly nextSlide: Locator;
  readonly viewerCaption: Locator;
  readonly activeSlide: Locator;
  readonly viewerPosition: Locator;
  readonly shareHeading: Locator;
  readonly facebookShareLink: Locator;
  readonly xShareLink: Locator;
  readonly linkedInShareLink: Locator;
  readonly emailShareLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cookieAcceptButton = page.getByRole('button', { name: 'Close and accept' });
    this.galleryEntries = page.locator('.gallery dl');
    this.subscribeLink = page.getByRole('link', { name: 'Subscribe for Updates on New Photos' });
    this.pageHeading = page.getByRole('main').getByRole('heading', { level: 1 });
    this.firstPhoto = this.galleryEntries.first();
    this.previousSlide = page.getByRole('button', { name: 'Previous slide' });
    this.nextSlide = page.getByRole('button', { name: 'Next slide' });
    this.viewerCaption = page.locator('.jp-carousel-photo-caption');
    this.activeSlide = page.locator('.swiper-slide-active');
    this.viewerPosition = page.locator('.jp-carousel-pagination');
    this.shareHeading = page.getByRole('heading', { name: 'Share with your friends' });
    this.facebookShareLink = page.getByRole('link', { name: 'Share on Facebook' });
    this.xShareLink = page.getByRole('link', { name: 'Share on X' });
    this.linkedInShareLink = page.getByRole('link', { name: 'Share on LinkedIn' });
    this.emailShareLink = page.getByRole('link', { name: 'Email a link to a friend' });
  }

  async open(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async acceptCookies(): Promise<void> {
    await this.cookieAcceptButton.click();
  }

  async clickSubscribe(): Promise<void> {
    await this.subscribeLink.click();
  }

  async openFirstPhoto(): Promise<void> {
    await this.firstPhoto.click();
  }

  async closePhotoViewer(): Promise<void> {
    await this.page.keyboard.press('Escape');
  }

  async clickNextSlide(): Promise<void> {
    await this.nextSlide.click();
  }

  async clickPreviousSlide(): Promise<void> {
    await this.previousSlide.click();
  }

  async verifyGalleryPhotosLoaded(expectedCount: number): Promise<void> {
    await expect(this.galleryEntries).toHaveCount(expectedCount);
    for (let index = 0; index < expectedCount; index++) {
      const entry = this.galleryEntries.nth(index);
      const photo = entry.locator('img');
      const caption = entry.locator('dd');
      await entry.scrollIntoViewIfNeeded();
      await expect(photo).toBeVisible();
      await expect(photo).not.toHaveJSProperty('naturalWidth', 0);
      await expect(caption).toBeVisible();
      await expect(caption).toContainText(/\S/);
    }
  }

  async verifyPageLoaded(path: string, heading: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${path}$`));
    await expect(this.pageHeading).toBeVisible();
    await expect(this.pageHeading).toHaveText(heading);
  }

  async verifyShareLinks(pageUrl: string, pageTitle: string): Promise<void> {
    await expect(this.shareHeading).toBeVisible();
    for (const [link, service] of [
      [this.facebookShareLink, 'facebook'],
      [this.xShareLink, 'twitter'],
      [this.linkedInShareLink, 'linkedin'],
    ] as const) {
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', `${pageUrl}?share=${service}&nb=1`);
    }
    await expect(this.emailShareLink).toBeVisible();
    const subject = encodeURIComponent(`[Shared Post] ${pageTitle}`);
    const body = encodeURIComponent(pageUrl);
    await expect(this.emailShareLink).toHaveAttribute(
      'href',
      `mailto:?subject=${subject}&body=${body}&share=email&nb=1`,
    );
  }

  async verifyPhotoDisplayed(position: string, caption: string, imageFile: string): Promise<void> {
    await expect(this.activeSlide).toHaveAttribute('aria-label', position);
    await expect(this.activeSlide).toBeInViewport({ ratio: 1 });
    await expect(this.activeSlide.locator('img')).toBeVisible();
    await expect(this.activeSlide.locator('img')).not.toHaveJSProperty('naturalWidth', 0);
    await expect(this.activeSlide.locator('img')).toHaveAttribute('src', new RegExp(imageFile.replace('.', '\\.')));
    await expect(this.viewerPosition).toBeVisible();
    await expect(this.viewerPosition).toHaveText(position);
    await expect(this.viewerCaption).toBeVisible();
    await expect(this.viewerCaption).toHaveText(caption);
    await expect(this.previousSlide).toBeVisible();
    await expect(this.nextSlide).toBeVisible();
  }

  async verifyPhotoViewerClosed(): Promise<void> {
    await expect(this.nextSlide).not.toBeVisible();
    await expect(this.pageHeading).toBeVisible();
    await expect(this.firstPhoto).toBeVisible();
  }
}
