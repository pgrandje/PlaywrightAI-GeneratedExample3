// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Things page', () => {
  test('Things page loads and every gallery photo is displayed', { tag: '@smoke' }, async ({ homePage, thingsPage, subscribePage, siteData }) => {
    // 1. Open Home and select Things in the main menu.
    await test.step('Open Things from Home', async () => {
      await homePage.open(siteData.baseUrl);
      await homePage.acceptCookies();
      await homePage.clickThings();
      await thingsPage.verifyThingsPageLoaded(siteData.things.path);
    });

    // 2. Scroll through every gallery entry and inspect each photograph and caption.
    await thingsPage.verifyGalleryPhotosLoaded(siteData.things.photoCount);

    // 3. Select Subscribe for Updates on New Photos.
    await test.step('Open Subscribe from Things', async () => {
      await thingsPage.clickSubscribe();
      await subscribePage.verifySubscribePageLoaded(siteData.home.subscribePath);
    });
  });
});
