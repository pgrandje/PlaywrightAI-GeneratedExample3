import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base-page';

export class SubscribePage extends BasePage {
  readonly nameField: Locator;
  readonly emailField: Locator;
  readonly commentField: Locator;
  readonly submitButton: Locator;
  readonly subscribeHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.nameField = page.locator('input[name="g205-name"]');
    this.emailField = page.locator('input[name="g205-email"]');
    this.commentField = page.locator('textarea[name="g205-comment"]');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.subscribeHeading = page.getByRole('heading', { level: 1, name: 'Subscribe' });
  }

  async expectSubscribePageLoaded() {
    await expect(this.subscribeHeading).toBeVisible();
    await expect(this.nameField).toBeVisible();
    await expect(this.emailField).toBeVisible();
    await expect(this.commentField).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  async expectURLPath() {
    await this.page.waitForURL('**/contact-me/');
  }

  async fillForm(name: string, email: string, comment: string) {
    await this.nameField.fill(name);
    await this.emailField.fill(email);
    await this.commentField.fill(comment);
  }

  async submitForm() {
    await this.submitButton.click();
  }

  async submitEmptyForm() {
    await this.submitButton.click();
  }

  async clearField(field: Locator) {
    await field.clear();
  }

  async verifyFieldIsEmpty(field: Locator) {
    await expect(field).toHaveValue('');
  }
}
