// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Things page', () => {
  test('Things photo opens and closes', { tag: '@regression' }, async ({ thingsPage, siteData }) => {
    // 1. Open Things and select the first photograph.
    await thingsPage.open(`${siteData.baseUrl}${siteData.things.path.slice(1)}`);
    await thingsPage.acceptCookies();
    await thingsPage.openFirstPhoto();
    await thingsPage.verifyPhotoDisplayed(siteData.things.firstPhotoPosition, siteData.things.firstPhotoCaption, siteData.things.firstPhotoFile);

    // 2. Close the viewer with Escape.
    await thingsPage.closePhotoViewer();
    await thingsPage.verifyPhotoViewerClosed();
    await thingsPage.openFirstPhoto();
    await thingsPage.verifyPhotoDisplayed(siteData.things.firstPhotoPosition, siteData.things.firstPhotoCaption, siteData.things.firstPhotoFile);
    await thingsPage.closePhotoViewer();
    await thingsPage.verifyPhotoViewerClosed();
  });
});
