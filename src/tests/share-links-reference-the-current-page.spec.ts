// spec: specs/photography-test-plan.md
// seed: src/tests/seed.spec.ts
import { test } from '../fixtures/base';

test.describe('Sharing cookies and site actions', () => {
  test('Share links reference the current page', { tag: '@regression' }, async ({ sitePage, siteData }) => {
    // 1. Open Places and locate Share with your friends.
    const places = siteData.navigation[1];
    const placesUrl = new URL(places.path, siteData.baseUrl).href;
    await sitePage.open(placesUrl);
    await sitePage.acceptCookies();

    // 2. Inspect each share destination, using a controlled new window if needed without sending or posting.
    await sitePage.verifyShareLinks(placesUrl, places.heading);

    // 3. Repeat the destination check on People, Nature, Things, Subscribe and About Me in fresh visits.
    for (const destination of siteData.navigation.slice(2)) {
      await test.step(`Check share links on ${destination.name}`, async () => {
        const url = new URL(destination.path, siteData.baseUrl).href;
        await sitePage.open(url);
        await sitePage.verifyShareLinks(url, destination.heading);
      });
    }
  });
});
