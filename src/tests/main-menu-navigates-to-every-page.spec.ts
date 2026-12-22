// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Home page and main menu', () => {
  test('Main Menu navigates to every page', { tag: '@smoke' }, async ({ homePage, siteData }) => {
    // 1. Open Home and inspect the main menu.
    await homePage.open(siteData.baseUrl);
    await homePage.acceptCookies();
    await homePage.verifyMenuItems(siteData.navigation.map(destination => destination.name));

    // 2. Select each menu item in turn, returning to Home before selecting the next item.
    for (const destination of siteData.navigation) {
      await test.step(`Open ${destination.name}`, async () => {
        await homePage.selectMenuItem(destination.name);
        await homePage.verifyPageLoaded(destination.path, destination.heading);
        await homePage.selectMenuItem(siteData.navigation[0].name);
      });
    }
  });
});
