// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Nature page', () => {
  test('Nature photo opens and closes', { tag: '@regression' }, async ({ naturePage, siteData }) => {
    // 1. Open Nature and select the first photograph.
    await naturePage.open(`${siteData.baseUrl}${siteData.nature.path.slice(1)}`);
    await naturePage.acceptCookies();
    await naturePage.openFirstPhoto();
    await naturePage.verifyPhotoDisplayed(siteData.nature.firstPhotoPosition, siteData.nature.firstPhotoCaption, siteData.nature.firstPhotoFile);

    // 2. Close the viewer with Escape.
    await naturePage.closePhotoViewer();
    await naturePage.verifyPhotoViewerClosed();
    await naturePage.openFirstPhoto();
    await naturePage.verifyPhotoDisplayed(siteData.nature.firstPhotoPosition, siteData.nature.firstPhotoCaption, siteData.nature.firstPhotoFile);
    await naturePage.closePhotoViewer();
    await naturePage.verifyPhotoViewerClosed();
  });
});
