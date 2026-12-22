import { expect, Locator, Page, Route } from '@playwright/test';
import { BasePage } from './base-page';

export type SubscriptionFields = {
  name: string;
  email: string;
  comment: string;
};

export class SubscribePage extends BasePage {
  readonly heading: Locator;
  readonly form: Locator;
  readonly nameField: Locator;
  readonly emailField: Locator;
  readonly commentField: Locator;
  readonly submitButton: Locator;
  private readonly blockRequest: (route: Route) => Promise<void>;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Subscribe', exact: true });
    this.form = page.getByRole('form', { name: 'Subscribe' });
    this.nameField = this.form.getByRole('textbox', { name: 'Name', exact: true });
    this.emailField = this.form.getByRole('textbox', { name: 'Email', exact: true });
    this.commentField = this.form.getByRole('textbox', { name: 'Comment', exact: true });
    this.submitButton = this.form.getByRole('button', { name: 'Submit' });
    this.blockRequest = async route => {
      await route.abort();
    };
  }

  async blockOutboundSubmissions(subscriptionUrl: string): Promise<void> {
    await this.page.routeWebSocket('**/*', webSocket => webSocket.close());
    await this.page.route('**/*', async route => {
      const request = route.request();
      const safeNavigation = request.isNavigationRequest()
        && request.method() === 'GET'
        && request.url() === subscriptionUrl;
      if (
        (request.isNavigationRequest() && !safeNavigation)
        || !['GET', 'HEAD'].includes(request.method())
        || ['fetch', 'xhr', 'eventsource', 'websocket'].includes(request.resourceType())
      ) {
        await route.abort();
      } else {
        await route.continue();
      }
    });
  }

  async fillSubscriptionForm(values: Partial<SubscriptionFields>): Promise<void> {
    if (values.name !== undefined) await this.nameField.fill(values.name);
    if (values.email !== undefined) await this.emailField.fill(values.email);
    if (values.comment !== undefined) await this.commentField.fill(values.comment);
  }

  async openProtectedSubscriptionForm(url: string): Promise<void> {
    // Permit a fresh page load, then block all requests before entering test data.
    await this.page.unroute('**/*', this.blockRequest);
    await this.open(url);
    await this.page.route('**/*', this.blockRequest);
  }

  async fillSubscriptionFormExcept(values: SubscriptionFields, missing: keyof SubscriptionFields): Promise<void> {
    await this.fillSubscriptionForm({ ...values, [missing]: '' });
  }

  async submitSubscriptionForm(): Promise<void> {
    await this.submitButton.click();
  }

  async verifySubscribePageLoaded(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${path}$`));
    await expect(this.heading).toBeVisible();
  }

  async verifySubscriptionFormIsDisplayed(description: string): Promise<void> {
    await expect(this.page.getByText(description)).toBeVisible();
    for (const field of [this.nameField, this.emailField, this.commentField]) {
      await expect(field).toBeVisible();
      await expect(field).toHaveJSProperty('required', true);
      await expect(field).toHaveAttribute('aria-required', 'true');
    }
    await expect(this.submitButton).toBeVisible();
  }

  async verifyRequiredFieldIsIdentified(name: keyof SubscriptionFields): Promise<void> {
    const fields = {
      name: this.nameField,
      email: this.emailField,
      comment: this.commentField,
    };
    const labels = { name: 'Name', email: 'Email', comment: 'Comment' };
    await expect(this.form).toBeVisible();
    await expect(fields[name]).toHaveAttribute('aria-invalid', 'true');
    await expect(this.form.getByRole('link', { name: `${labels[name]}: This field is required.` })).toBeVisible();
  }

  async verifyEmailIsInvalid(): Promise<void> {
    await expect(this.emailField).toHaveAttribute('aria-invalid', 'true');
    await expect(this.form.getByRole('link', { name: 'Email: Please enter a valid email address' })).toBeVisible();
  }

  async verifySubscriptionValues(values: SubscriptionFields): Promise<void> {
    await expect(this.form).toBeVisible();
    await expect(this.nameField).toHaveValue(values.name);
    await expect(this.emailField).toHaveValue(values.email);
    await expect(this.commentField).toHaveValue(values.comment);
  }
}
