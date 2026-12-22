// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Places page', () => {
  test('Places photo opens in viewer with correct caption', { tag: '@regression' }, async ({ placesPage, siteData }) => {
    // 1. Open Places and select its first gallery photo.
    await placesPage.open(`${siteData.baseUrl}${siteData.places.path.slice(1)}`);
    await placesPage.acceptCookies();
    await placesPage.openFirstPhoto();
    await placesPage.verifyPhotoDisplayed(siteData.places.firstPhotoPosition, siteData.places.firstPhotoCaption, siteData.places.firstPhotoFile);

    // 2. Press Escape.
    await placesPage.closePhotoViewer();
    await placesPage.verifyPhotoViewerClosed();
    await placesPage.openFirstPhoto();
    await placesPage.verifyPhotoDisplayed(siteData.places.firstPhotoPosition, siteData.places.firstPhotoCaption, siteData.places.firstPhotoFile);
    await placesPage.closePhotoViewer();
    await placesPage.verifyPhotoViewerClosed();
  });
});
