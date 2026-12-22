import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test as base } from '@playwright/test';
import { HomePage, MenuItem } from '../pages/home-page';
import { PlacesPage } from '../pages/places-page';
import { PeoplePage } from '../pages/people-page';
import { NaturePage } from '../pages/nature-page';
import { ThingsPage } from '../pages/things-page';
import { SubscribePage } from '../pages/subscribe-page';
import { AboutPage } from '../pages/about-page';
import { BasePage } from '../pages/base-page';

type SiteData = {
  baseUrl: string;
  home: {
    title: string;
    featuredPhotoCount: number;
    firstFeaturedPhotoName: string;
    firstFeaturedPhotoCaption: string;
    firstFeaturedPhotoFile: string;
    firstFeaturedPhotoPosition: string;
    subscribePath: string;
  };
  places: {
    path: string;
    photoCount: number;
    firstPhotoCaption: string;
    firstPhotoFile: string;
    firstPhotoPosition: string;
    firstPhotoComment: string;
    secondPhotoCaption: string;
    secondPhotoFile: string;
    secondPhotoPosition: string;
  };
  people: {
    path: string;
    photoCount: number;
    firstPhotoCaption: string;
    firstPhotoFile: string;
    firstPhotoPosition: string;
  };
  nature: {
    path: string;
    photoCount: number;
    firstPhotoCaption: string;
    firstPhotoFile: string;
    firstPhotoPosition: string;
  };
  things: {
    path: string;
    photoCount: number;
    firstPhotoCaption: string;
    firstPhotoFile: string;
    firstPhotoPosition: string;
  };
  about: {
    path: string;
  };
  subscribe: {
    mailingListDescription: string;
    testForm: {
      name: string;
      email: string;
      comment: string;
    };
    invalidEmail: string;
  };
  navigation: {
    name: MenuItem;
    path: string;
    heading: string;
  }[];
};

type Fixtures = {
  sitePage: BasePage;
  homePage: HomePage;
  placesPage: PlacesPage;
  peoplePage: PeoplePage;
  naturePage: NaturePage;
  thingsPage: ThingsPage;
  subscribePage: SubscribePage;
  aboutPage: AboutPage;
  siteData: SiteData;
};

export const test = base.extend<Fixtures>({
  sitePage: async ({ page }, use) => {
    await use(new BasePage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  placesPage: async ({ page }, use) => {
    await use(new PlacesPage(page));
  },
  peoplePage: async ({ page }, use) => {
    await use(new PeoplePage(page));
  },
  naturePage: async ({ page }, use) => {
    await use(new NaturePage(page));
  },
  thingsPage: async ({ page }, use) => {
    await use(new ThingsPage(page));
  },
  subscribePage: async ({ page }, use) => {
    await use(new SubscribePage(page));
  },
  aboutPage: async ({ page }, use) => {
    await use(new AboutPage(page));
  },
  siteData: async ({}, use) => {
    const data = JSON.parse(readFileSync(resolve('data/site.json'), 'utf8')) as SiteData;
    await use(data);
  },
});
