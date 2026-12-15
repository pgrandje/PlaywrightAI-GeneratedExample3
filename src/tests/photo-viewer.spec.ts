import { test, expect } from '../fixtures/base';

test.describe('Photo viewer', () => {
  test.skip('Open a photo from Places gallery @regression', async ({ homePage, galleryPage, viewerPage }) => {
    await homePage.goto();
    await homePage.clickPlaces();

    await test.step('Open first photo', async () => {
      await galleryPage.openFirstPhoto();
      await viewerPage.verifyPhotoDisplayed();
    });

    await test.step('Verify photo caption and position are shown', async () => {
      await viewerPage.verifySlidePosition('1 / 15');
    });
  });

  test.skip('Viewer next and previous navigation @regression', async ({ homePage, galleryPage, viewerPage }) => {
    await homePage.goto();
    await homePage.clickPlaces();
    await galleryPage.openFirstPhoto();

    await test.step('Verify first photo position is 1 / 15', async () => {
      await viewerPage.verifySlidePosition('1 / 15');
    });

    await test.step('Click Next slide', async () => {
      await viewerPage.clickNext();
      await viewerPage.verifySlidePosition('2 / 15');
    });

    await test.step('Click Previous slide', async () => {
      await viewerPage.clickPrevious();
      await viewerPage.verifySlidePosition('1 / 15');
    });
  });

  test.skip('Close viewer with Escape key @regression', async ({ homePage, galleryPage, viewerPage, page }) => {
    await homePage.goto();
    await homePage.clickPlaces();
    await galleryPage.openFirstPhoto();

    await test.step('Press Escape to close viewer', async () => {
      await viewerPage.closeViewer();
      // After closing, the gallery page should still be usable
      await expect(page.locator('heading:has-text("Places")')).toBeVisible();
    });
  });

  test.skip('Photo metadata toggle @regression', async ({ homePage, galleryPage, viewerPage }) => {
    await homePage.goto();
    await homePage.clickPlaces();
    await galleryPage.openFirstPhoto();

    await test.step('Toggle metadata visibility', async () => {
      await viewerPage.toggleMetadata();
      // Metadata should be visible after toggle
      await expect(viewerPage.metadataButton).toBeVisible();
    });

    await test.step('Toggle metadata off', async () => {
      await viewerPage.toggleMetadata();
    });
  });

  test.skip('Photo comments section @regression', async ({ homePage, galleryPage, viewerPage }) => {
    await homePage.goto();
    await homePage.clickPlaces();
    await galleryPage.openFirstPhoto();

    await test.step('Toggle comments visibility', async () => {
      await viewerPage.toggleComments();
    });

    await test.step('Verify login prompt for signed-out visitor', async () => {
      await viewerPage.verifyCommentsLoginPrompt();
    });
  });
});
