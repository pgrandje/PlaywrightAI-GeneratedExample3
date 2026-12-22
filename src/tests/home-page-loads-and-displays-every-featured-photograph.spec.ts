// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Home page and main menu', () => {
  test('Home page loads and displays every featured photograph', { tag: '@smoke' }, async ({ homePage, siteData }) => {
    // 1. Open the base URL in a fresh desktop browser.
    await homePage.open(siteData.baseUrl);
    await homePage.acceptCookies();
    await homePage.verifyHomePageLoaded(siteData.home.title);

    // 2. Scroll through the featured gallery, checking each photo.
    await homePage.verifyFeaturedPhotosLoaded(siteData.home.featuredPhotoCount);

    // 3. Locate Subscribe for Updates on New Photos.
    await homePage.verifySubscribeLink(siteData.home.subscribePath);
  });
});
