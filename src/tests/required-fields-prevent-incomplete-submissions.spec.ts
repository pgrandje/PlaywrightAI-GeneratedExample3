// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Subscribe page', () => {
  test.use({ serviceWorkers: 'block' });

  test('Required fields prevent incomplete submissions', { tag: '@regression' }, async ({ subscribePage, siteData }) => {
    const url = new URL(siteData.home.subscribePath, siteData.baseUrl).href;
    await subscribePage.blockOutboundSubmissions(url);

    // 1. Open Subscribe and attempt to submit an empty form.
    await subscribePage.openProtectedSubscriptionForm(url);
    await subscribePage.acceptCookies();
    await subscribePage.submitSubscriptionForm();
    await subscribePage.verifySubscribePageLoaded(siteData.home.subscribePath);
    await subscribePage.verifyRequiredFieldIsIdentified('name');

    // 2. In independent fresh form visits, leave each of Name, Email and Comment empty in turn while filling the other fields; attempt submission.
    for (const missing of ['name', 'email', 'comment'] as const) {
      await test.step(`Leave ${missing} empty`, async () => {
        await subscribePage.openProtectedSubscriptionForm(url);
        await subscribePage.fillSubscriptionFormExcept(siteData.subscribe.testForm, missing);
        await subscribePage.submitSubscriptionForm();
        await subscribePage.verifySubscribePageLoaded(siteData.home.subscribePath);
        await subscribePage.verifyRequiredFieldIsIdentified(missing);
      });
    }
  });
});
