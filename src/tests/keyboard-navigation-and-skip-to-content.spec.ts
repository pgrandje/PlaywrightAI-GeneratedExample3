// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Home page and main menu', () => {
  test('Keyboard navigation and skip to content', { tag: '@regression' }, async ({ homePage, siteData }) => {
    // 1. Open Home and navigate using Tab and Shift+Tab.
    await homePage.open(siteData.baseUrl);
    await homePage.pressTab();
    await homePage.verifyHeaderPhotoHasVisibleFocus();
    await homePage.pressTab();
    await homePage.verifySiteTitleHasVisibleFocus();
    await homePage.pressShiftTab();
    await homePage.verifyHeaderPhotoHasVisibleFocus();

    // 2. Focus and activate Skip to content.
    await homePage.pressTab();
    await homePage.pressTab();
    await homePage.verifySkipToContentHasVisibleFocus();
    await homePage.pressEnter();
    await homePage.pressTab();
    await homePage.verifySkipToContentReached(siteData.baseUrl);
  });
});
