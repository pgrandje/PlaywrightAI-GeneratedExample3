// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Photo viewer', () => {
  test('Home photo opens and closes in the viewer', { tag: '@regression' }, async ({ homePage, siteData }) => {
    // 1. Open Home and select a featured photo.
    await homePage.open(siteData.baseUrl);
    await homePage.acceptCookies();
    await homePage.openFeaturedPhoto(siteData.home.firstFeaturedPhotoName);
    await homePage.verifyPhotoDisplayed(siteData.home.firstFeaturedPhotoPosition, siteData.home.firstFeaturedPhotoCaption, siteData.home.firstFeaturedPhotoFile);

    // 2. Press Escape.
    await homePage.closePhotoViewer();
    await homePage.verifyFeaturedPhotoViewerClosed(siteData.home.firstFeaturedPhotoName, siteData.baseUrl);
  });
});
