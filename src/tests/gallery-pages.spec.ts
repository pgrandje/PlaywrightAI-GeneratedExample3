import { test, expect } from '../fixtures/base';

test.describe('Category galleries', () => {
  test('Places: main menu loads every image @smoke', async ({ homePage, galleryPage, page }) => {
    await homePage.goto();

    await test.step('Select Places from main menu', async () => {
      await homePage.clickPlaces();
      await galleryPage.expectURLPath('/places/');
      await galleryPage.expectGalleryHeading('Places');
    });

    await test.step('Verify 15 gallery items are present', async () => {
      galleryPage.verifyGalleryItemCount(15);
    });

    await test.step('Verify every image is visible and loaded', async () => {
      await galleryPage.verifyAllImagesLoaded();
    });
  });

  test('People: main menu loads every image @smoke', async ({ homePage, galleryPage, page }) => {
    await homePage.goto();

    await test.step('Select People from main menu', async () => {
      await homePage.clickPeople();
      await galleryPage.expectURLPath('/people/');
      await galleryPage.expectGalleryHeading('People');
    });

    await test.step('Verify 8 gallery items are present', async () => {
      galleryPage.verifyGalleryItemCount(8);
    });

    await test.step('Verify every image is visible and loaded', async () => {
      await galleryPage.verifyAllImagesLoaded();
    });
  });

  test('Nature: main menu loads every image @smoke', async ({ homePage, galleryPage, page }) => {
    await homePage.goto();

    await test.step('Select Nature from main menu', async () => {
      await homePage.clickNature();
      await galleryPage.expectURLPath('/nature/');
      await galleryPage.expectGalleryHeading('Nature');
    });

    await test.step('Verify 19 gallery items are present', async () => {
      galleryPage.verifyGalleryItemCount(19);
    });

    await test.step('Verify every image is visible and loaded', async () => {
      await galleryPage.verifyAllImagesLoaded();
    });
  });

  test('Things: main menu loads every image @smoke', async ({ homePage, galleryPage, page }) => {
    await homePage.goto();

    await test.step('Select Things from main menu', async () => {
      await homePage.clickThings();
      await galleryPage.expectURLPath('/things/');
      await galleryPage.expectGalleryHeading('Things');
    });

    await test.step('Verify 6 gallery items are present', async () => {
      galleryPage.verifyGalleryItemCount(6);
    });

    await test.step('Verify every image is visible and loaded', async () => {
      await galleryPage.verifyAllImagesLoaded();
    });
  });
});
