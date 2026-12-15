import { test, expect } from '../fixtures/base';

test.describe('Sharing and site actions', () => {
  test('Share links are available @regression', async ({ homePage, page }) => {
    await homePage.goto();
    await homePage.clickPlaces();

    await test.step('Locate Share with your friends section', async () => {
      const shareHeading = page.getByRole('heading', { level: 3, name: 'Share with your friends' });
      await expect(shareHeading).toBeVisible();
    });

    await test.step('Verify Facebook, X, LinkedIn, and Email share links', async () => {
      await expect(page.getByRole('link', { name: /Share on Facebook/ })).toBeVisible();
      await expect(page.getByRole('link', { name: /Share on X/ })).toBeVisible();
      await expect(page.getByRole('link', { name: /Share on LinkedIn/ })).toBeVisible();
      await expect(page.getByRole('link', { name: /Email a link/ })).toBeVisible();
    });
  });

  test('Cookie notice and policy @regression', async ({ page }) => {
    await page.goto('https://paulgrandjeanphotography.com/', { waitUntil: 'networkidle' });

    await test.step('Verify cookie notice is displayed', async () => {
      const notice = page.locator('text=/Privacy & Cookies/');
      await expect(notice).toBeVisible();
    });

    await test.step('Verify Close and accept button', async () => {
      const closeButton = page.getByRole('button', { name: 'Close and accept' });
      await expect(closeButton).toBeVisible();
      await closeButton.click();
      await expect(closeButton).not.toBeVisible();
    });
  });

  test('Footer links are available @regression', async ({ page }) => {
    await page.goto('https://paulgrandjeanphotography.com/', { waitUntil: 'networkidle' });

    await test.step('Verify WordPress footer links', async () => {
      await expect(page.getByRole('link', { name: /Blog at WordPress/ })).toBeVisible();
      await expect(page.getByRole('link', { name: /Do Not Sell or Share My Personal Information/ })).toBeVisible();
    });
  });

  test('Site actions menu @regression', async ({ page }) => {
    await page.goto('https://paulgrandjeanphotography.com/', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Close and accept' }).click();

    await test.step('Open More options menu', async () => {
      const moreButton = page.getByRole('button', { name: 'More options' });
      await moreButton.click();

      const menu = page.getByRole('menu', { name: 'Site options' });
      await expect(menu).toBeVisible();
    });

    await test.step('Verify menu items are present', async () => {
      await expect(page.getByRole('menuitem', { name: 'Paul Grandjean Photography' })).toBeVisible();
      await expect(page.getByRole('menuitem', { name: 'Copy shortlink' })).toBeVisible();
      await expect(page.getByRole('menuitem', { name: /Manage subscriptions/ })).toBeVisible();
      await expect(page.getByRole('menuitem', { name: 'Sign up' })).toBeVisible();
      await expect(page.getByRole('menuitem', { name: 'Log in' })).toBeVisible();
      await expect(page.getByRole('menuitem', { name: 'Report this content' })).toBeVisible();
    });
  });
});
