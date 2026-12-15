import { test, expect } from '../fixtures/base';

test.describe('Home and main navigation', () => {
  test('Home page and featured photographs @smoke', async ({ homePage }) => {
    await homePage.goto();

    await test.step('Verify page title, heading, site name, tagline, header photograph, main menu, and footer', async () => {
      await homePage.verifyHomePageLoaded();
      await expect(homePage.page).toHaveTitle(/Paul Grandjean Photography/);
    });

    await test.step('Verify all featured photographs are visible and loaded', async () => {
      await homePage.verifyFeaturedPhotosVisible();
    });

    await test.step('Verify Subscribe for Updates link is displayed', async () => {
      await homePage.verifySubscribeButtonVisible();
    });
  });

  test('Return home from another page @regression', async ({ homePage }) => {
    await homePage.goto();

    await test.step('Navigate to About Me then return Home via menu', async () => {
      await homePage.clickAboutMe();
      await homePage.page.waitForURL('**/about-2/**');
      await homePage.clickHome();
      await homePage.page.waitForURL('**/');
      await homePage.verifyHomePageLoaded();
    });

    await test.step('Return Home via site title link', async () => {
      await homePage.clickAboutMe();
      await homePage.clickSiteTitle();
      await homePage.page.waitForURL('**/');
      await homePage.verifyHomePageLoaded();
    });
  });

  test('Browser history @regression', async ({ homePage }) => {
    await homePage.goto();

    await test.step('Navigate from Home to Places then to People', async () => {
      await homePage.clickPlaces();
      await homePage.page.waitForURL('**/places/**');
      await homePage.clickPeople();
      await homePage.page.waitForURL('**/people/**');
    });

    await test.step('Use browser Back to return to Places', async () => {
      await homePage.clickBrowserBack();
      await homePage.page.waitForURL('**/places/**');
    });

    await test.step('Use browser Forward to return to People', async () => {
      await homePage.clickBrowserForward();
      await homePage.page.waitForURL('**/people/**');
    });
  });

  test('Mobile menu @regression', async ({ homePage, page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await homePage.goto();

    await test.step('Verify Menu is displayed and can be opened', async () => {
      await expect(homePage.menuButton).toBeVisible();
      await homePage.menuButton.click();
      await expect(homePage.homeLink).toBeVisible();
    });

    await test.step('Verify menu items are available', async () => {
      await expect(homePage.placesLink).toBeVisible();
      await expect(homePage.peopleLink).toBeVisible();
      await expect(homePage.natureLink).toBeVisible();
      await expect(homePage.thingsLink).toBeVisible();
      await expect(homePage.subscribeLink).toBeVisible();
      await expect(homePage.aboutMeLink).toBeVisible();
    });

    await test.step('Close menu and select a category', async () => {
      await homePage.menuButton.click();
      await homePage.clickPeople();
      await page.waitForURL('**/people/**');
    });
  });
});
