import { test, expect } from '../fixtures/base';

test.describe('About Me', () => {
  test('About page loads correctly @smoke', async ({ homePage, aboutPage }) => {
    await homePage.goto();

    await test.step('Select About Me from main menu', async () => {
      await homePage.clickAboutMe();
      await aboutPage.expectAboutPageLoaded();
    });

    await test.step('Verify biography and photo are displayed', async () => {
      await aboutPage.verifyPhotoLoaded();
      await aboutPage.verifyContactInfo();
    });

    await test.step('Verify Subscribe link is available', async () => {
      await expect(aboutPage.subscribeLink).toBeVisible();
    });
  });

  test('Subscribe link from About page @regression', async ({ homePage, aboutPage, subscribePage }) => {
    await homePage.goto();
    await homePage.clickAboutMe();

    await test.step('Click Subscribe link', async () => {
      await aboutPage.clickSubscribe();
      await subscribePage.expectURLPath();
      await subscribePage.expectSubscribePageLoaded();
    });
  });
});
