import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';

export class PlacesPage extends BasePage {
  readonly heading: Locator;
  readonly commentsToggle: Locator;
  readonly commentsLoginLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Places', exact: true });
    this.commentsToggle = page.getByRole('link', { name: 'Toggle photo comments visibility' });
    this.commentsLoginLink = page.getByRole('link', { name: 'logged in', exact: true });
  }

  async toggleComments(): Promise<void> {
    await this.commentsToggle.click();
  }

  async verifyPlacesPageLoaded(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${path}$`));
    await expect(this.heading).toBeVisible();
  }

  async verifyCommentIsVisible(comment: string): Promise<void> {
    await expect(this.page.getByText(comment, { exact: true })).toBeVisible();
    await expect(this.commentsLoginLink).toBeVisible();
    await expect(this.page.getByText('You must be', { exact: false })).toBeVisible();
  }

  async verifyCommentsAreClosed(): Promise<void> {
    await expect(this.commentsLoginLink).not.toBeVisible();
  }

  async verifyPreviousPhotoCommentIsNotDisplayed(comment: string): Promise<void> {
    await expect(this.commentsLoginLink).toBeVisible();
    await expect(this.page.getByText(comment, { exact: true })).not.toBeVisible();
  }
}
