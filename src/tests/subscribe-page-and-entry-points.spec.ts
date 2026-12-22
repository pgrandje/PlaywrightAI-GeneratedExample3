// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Subscribe page', () => {
  test('Subscribe page and entry points', { tag: '@smoke' }, async ({ homePage, placesPage, aboutPage, subscribePage, siteData }) => {
    // 1. Open Home and select Subscribe from the main menu.
    await test.step('Open Subscribe from the main menu', async () => {
      await homePage.open(siteData.baseUrl);
      await homePage.acceptCookies();
      await homePage.clickSubscribeMenu();
      await subscribePage.verifySubscribePageLoaded(siteData.home.subscribePath);
      await subscribePage.verifySubscriptionFormIsDisplayed(siteData.subscribe.mailingListDescription);
    });

    // 2. In separate fresh visits, select Subscribe for Updates from Home, a category gallery and About Me.
    await test.step('Open Subscribe from Home', async () => {
      await homePage.open(siteData.baseUrl);
      await homePage.clickSubscribe();
      await subscribePage.verifySubscribePageLoaded(siteData.home.subscribePath);
    });
    await test.step('Open Subscribe from Places', async () => {
      await placesPage.open(`${siteData.baseUrl}${siteData.places.path.slice(1)}`);
      await placesPage.clickSubscribe();
      await subscribePage.verifySubscribePageLoaded(siteData.home.subscribePath);
    });
    await test.step('Open Subscribe from About Me', async () => {
      await aboutPage.open(`${siteData.baseUrl}${siteData.about.path.slice(1)}`);
      await aboutPage.clickSubscribe();
      await subscribePage.verifySubscribePageLoaded(siteData.home.subscribePath);
    });
  });
});
