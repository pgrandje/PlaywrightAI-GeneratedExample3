// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Subscribe page', () => {
  test.use({ serviceWorkers: 'block' });

  test('Malformed email is rejected and can be corrected', { tag: '@regression' }, async ({ subscribePage, siteData }) => {
    const url = new URL(siteData.home.subscribePath, siteData.baseUrl).href;
    await subscribePage.blockOutboundSubmissions(url);

    // 1. Open Subscribe, fill Name and Comment, enter a malformed email, and attempt Submit with outbound submissions blocked.
    await subscribePage.openProtectedSubscriptionForm(url);
    await subscribePage.acceptCookies();
    const invalidValues = { ...siteData.subscribe.testForm, email: siteData.subscribe.invalidEmail };
    await subscribePage.fillSubscriptionForm(invalidValues);
    await subscribePage.submitSubscriptionForm();
    await subscribePage.verifySubscribePageLoaded(siteData.home.subscribePath);
    await subscribePage.verifyEmailIsInvalid();
    await subscribePage.verifySubscriptionValues(invalidValues);

    // 2. Correct the email without submitting.
    await subscribePage.fillSubscriptionForm({ email: siteData.subscribe.testForm.email });
    await subscribePage.verifySubscriptionValues(siteData.subscribe.testForm);
  });
});
