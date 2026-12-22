// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Photo viewer', () => {
  test('Viewer comments', { tag: '@regression' }, async ({ placesPage, siteData }) => {
    // 1. Open the first Places photograph.
    await placesPage.open(`${siteData.baseUrl}${siteData.places.path.slice(1)}`);
    await placesPage.acceptCookies();
    await placesPage.openFirstPhoto();
    await placesPage.verifyPhotoDisplayed(siteData.places.firstPhotoPosition, siteData.places.firstPhotoCaption, siteData.places.firstPhotoFile);

    // 2. Open comments.
    await placesPage.toggleComments();
    await placesPage.verifyCommentIsVisible(siteData.places.firstPhotoComment);

    // 3. Close comments and navigate to another photo.
    await placesPage.toggleComments();
    await placesPage.verifyCommentsAreClosed();
    await placesPage.clickNextSlide();
    await placesPage.verifyPhotoDisplayed(siteData.places.secondPhotoPosition, siteData.places.secondPhotoCaption, siteData.places.secondPhotoFile);
    await placesPage.toggleComments();
    await placesPage.verifyPreviousPhotoCommentIsNotDisplayed(siteData.places.firstPhotoComment);
  });
});
