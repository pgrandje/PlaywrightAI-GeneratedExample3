// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Home page and main menu', () => {
  test('Header and browser history return to the expected page', { tag: '@regression' }, async ({ homePage, placesPage, peoplePage, siteData }) => {
    // 1. Open Home, select About Me, then select the site-title link.
    await test.step('Return Home from About Me using the site title', async () => {
      await homePage.open(siteData.baseUrl);
      await homePage.acceptCookies();
      await homePage.clickAboutMe();
      await homePage.clickSiteTitle();
      await homePage.verifyHomePageLoaded(siteData.home.title);
    });

    // 2. Select Places, then select the header photograph.
    await test.step('Return Home from Places using the header photograph', async () => {
      await homePage.clickPlaces();
      await placesPage.verifyPlacesPageLoaded(siteData.places.path);
      await homePage.clickHeaderPhoto();
      await homePage.verifyHomePageLoaded(siteData.home.title);
    });

    // 3. Navigate from Home to Places and then People; press browser Back and then Forward.
    await test.step('Navigate using browser history', async () => {
      await homePage.clickPlaces();
      await placesPage.verifyPlacesPageLoaded(siteData.places.path);
      await homePage.clickPeople();
      await peoplePage.verifyPeoplePageLoaded(siteData.people.path);
      await homePage.goBack();
      await placesPage.verifyPlacesPageLoaded(siteData.places.path);
      await homePage.goForward();
      await peoplePage.verifyPeoplePageLoaded(siteData.people.path);
    });
  });
});
