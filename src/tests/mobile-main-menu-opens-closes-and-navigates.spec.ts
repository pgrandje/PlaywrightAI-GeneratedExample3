// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Home page and main menu', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('Mobile Main Menu opens closes and navigates', { tag: '@regression' }, async ({ homePage, peoplePage, siteData }) => {
    // 1. Set a 390 by 844 viewport and open Home.
    await homePage.open(siteData.baseUrl);
    await homePage.acceptCookies();
    await homePage.verifyMobileHomeLayout(390);

    // 2. Open Menu, inspect its links, then close it.
    await homePage.toggleMobileMenu();
    await homePage.verifyMenuItems(siteData.navigation.map(destination => destination.name));
    await homePage.toggleMobileMenu();
    await homePage.verifyMenuItemsHidden(siteData.navigation.map(destination => destination.name));

    // 3. Reopen Menu and select People.
    await test.step('Navigate to People', async () => {
      await homePage.toggleMobileMenu();
      await homePage.selectMenuItem('People');
      await peoplePage.verifyPeoplePageLoaded(siteData.people.path);
      await peoplePage.verifyPeopleGalleryAccessible();
    });
  });
});
