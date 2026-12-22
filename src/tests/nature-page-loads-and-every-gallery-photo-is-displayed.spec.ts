// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Nature page', () => {
  test('Nature page loads and every gallery photo is displayed', { tag: '@smoke' }, async ({ homePage, naturePage, subscribePage, siteData }) => {
    // 1. Open Home and select Nature in the main menu.
    await test.step('Open Nature from Home', async () => {
      await homePage.open(siteData.baseUrl);
      await homePage.acceptCookies();
      await homePage.clickNature();
      await naturePage.verifyNaturePageLoaded(siteData.nature.path);
    });

    // 2. Scroll through every gallery entry and inspect each photograph and caption.
    await naturePage.verifyGalleryPhotosLoaded(siteData.nature.photoCount);

    // 3. Select Subscribe for Updates on New Photos.
    await test.step('Open Subscribe from Nature', async () => {
      await naturePage.clickSubscribe();
      await subscribePage.verifySubscribePageLoaded(siteData.home.subscribePath);
    });
  });
});
