import { test as base } from '@playwright/test';
import { HomePage } from '../pages/home-page';
import { GalleryPage } from '../pages/gallery-page';
import { ViewerPage } from '../pages/viewer-page';
import { SubscribePage } from '../pages/subscribe-page';
import { AboutPage } from '../pages/about-page';

type Fixtures = {
  homePage: HomePage;
  galleryPage: GalleryPage;
  viewerPage: ViewerPage;
  subscribePage: SubscribePage;
  aboutPage: AboutPage;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
  galleryPage: async ({ page }, use) => {
    const galleryPage = new GalleryPage(page);
    await use(galleryPage);
  },
  viewerPage: async ({ page }, use) => {
    const viewerPage = new ViewerPage(page);
    await use(viewerPage);
  },
  subscribePage: async ({ page }, use) => {
    const subscribePage = new SubscribePage(page);
    await use(subscribePage);
  },
  aboutPage: async ({ page }, use) => {
    const aboutPage = new AboutPage(page);
    await use(aboutPage);
  },
});

export { expect } from '@playwright/test';
