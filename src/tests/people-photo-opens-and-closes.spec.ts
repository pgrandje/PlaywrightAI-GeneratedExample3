// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('People page', () => {
  test('People photo opens and closes', { tag: '@regression' }, async ({ peoplePage, siteData }) => {
    // 1. Open People and select the first photograph.
    await peoplePage.open(`${siteData.baseUrl}${siteData.people.path.slice(1)}`);
    await peoplePage.acceptCookies();
    await peoplePage.openFirstPhoto();
    await peoplePage.verifyPhotoDisplayed(siteData.people.firstPhotoPosition, siteData.people.firstPhotoCaption, siteData.people.firstPhotoFile);

    // 2. Close the viewer with Escape.
    await peoplePage.closePhotoViewer();
    await peoplePage.verifyPhotoViewerClosed();
    await peoplePage.openFirstPhoto();
    await peoplePage.verifyPhotoDisplayed(siteData.people.firstPhotoPosition, siteData.people.firstPhotoCaption, siteData.people.firstPhotoFile);
    await peoplePage.closePhotoViewer();
    await peoplePage.verifyPhotoViewerClosed();
  });
});
