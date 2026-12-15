import { Page, Locator, expect } from '@playwright/test';

export class ViewerPage {
  readonly nextButton: Locator;
  readonly previousButton: Locator;
  readonly photoCaption: Locator;
  readonly metadataButton: Locator;
  readonly commentsButton: Locator;

  constructor(readonly page: Page) {
    this.nextButton = page.getByRole('button', { name: 'Next slide' });
    this.previousButton = page.getByRole('button', { name: 'Previous slide' });
    this.metadataButton = page.getByRole('link', { name: 'Toggle photo metadata visibility' });
    this.commentsButton = page.getByRole('link', { name: 'Toggle photo comments visibility' });
  }

  async verifyPhotoDisplayed() {
    const carousel = this.page.locator('[role="region"]');
    await expect(carousel).toBeVisible();
  }

  async clickNext() {
    await this.nextButton.click();
  }

  async clickPrevious() {
    await this.previousButton.click();
  }

  async closeViewer() {
    await this.page.keyboard.press('Escape');
  }

  async verifySlidePosition(position: string) {
    const positionText = this.page.locator(`text=${position}`);
    await expect(positionText).toBeVisible();
  }

  async toggleMetadata() {
    await this.metadataButton.click();
  }

  async toggleComments() {
    await this.commentsButton.click();
  }

  async verifyCommentsLoginPrompt() {
    const loginPrompt = this.page.locator('text=You must be logged in to post a comment');
    await expect(loginPrompt).toBeVisible();
  }

  async navigateWithKeyboard(key: string) {
    await this.page.keyboard.press(key);
  }
}
