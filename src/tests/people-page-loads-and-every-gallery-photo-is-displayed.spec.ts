// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('People page', () => {
  test('People page loads and every gallery photo is displayed', { tag: '@smoke' }, async ({ homePage, peoplePage, subscribePage, siteData }) => {
    // 1. Open Home and select People in the main menu.
    await test.step('Open People from Home', async () => {
      await homePage.open(siteData.baseUrl);
      await homePage.acceptCookies();
      await homePage.clickPeople();
      await peoplePage.verifyPeoplePageLoaded(siteData.people.path);
    });

    // 2. Scroll through every gallery entry and inspect each photograph and caption.
    await peoplePage.verifyGalleryPhotosLoaded(siteData.people.photoCount);

    // 3. Select Subscribe for Updates on New Photos.
    await test.step('Open Subscribe from People', async () => {
      await peoplePage.clickSubscribe();
      await subscribePage.verifySubscribePageLoaded(siteData.home.subscribePath);
    });
  });
});
