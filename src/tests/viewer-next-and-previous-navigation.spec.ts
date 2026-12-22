// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Photo viewer', () => {
  test('Viewer next and previous navigation', { tag: '@regression' }, async ({ placesPage, siteData }) => {
    // 1. Open Places and select the first photo.
    await placesPage.open(`${siteData.baseUrl}${siteData.places.path.slice(1)}`);
    await placesPage.acceptCookies();
    await placesPage.openFirstPhoto();
    await placesPage.verifyPhotoDisplayed(siteData.places.firstPhotoPosition, siteData.places.firstPhotoCaption, siteData.places.firstPhotoFile);

    // 2. Select Next, then Previous.
    await placesPage.clickNextSlide();
    await placesPage.verifyPhotoDisplayed(siteData.places.secondPhotoPosition, siteData.places.secondPhotoCaption, siteData.places.secondPhotoFile);
    await placesPage.clickPreviousSlide();
    await placesPage.verifyPhotoDisplayed(siteData.places.firstPhotoPosition, siteData.places.firstPhotoCaption, siteData.places.firstPhotoFile);
  });
});
