// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Places page', () => {
  test('Places page loads and every gallery photo is displayed', { tag: '@smoke' }, async ({ homePage, placesPage, subscribePage, siteData }) => {
    // 1. Open Home and select Places in the main menu.
    await test.step('Open Places from Home', async () => {
      await homePage.open(siteData.baseUrl);
      await homePage.acceptCookies();
      await homePage.clickPlaces();
      await placesPage.verifyPlacesPageLoaded(siteData.places.path);
    });

    // 2. Scroll through every gallery entry, inspecting the photo and associated caption.
    await placesPage.verifyGalleryPhotosLoaded(siteData.places.photoCount);

    // 3. Select Subscribe for Updates on New Photos.
    await test.step('Open Subscribe from Places', async () => {
      await placesPage.clickSubscribe();
      await subscribePage.verifySubscribePageLoaded(siteData.home.subscribePath);
    });
  });
});
