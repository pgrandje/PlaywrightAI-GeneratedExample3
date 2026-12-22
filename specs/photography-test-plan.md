# Paul Grandjean Photography — Test Plan

## Application Overview

Explored 2026-12-18 with the Playwright planner in a signed-out Chromium session. Base URL: https://paulgrandjeanphotography.com/. Each scenario starts independently in a fresh browser context with no cookies, storage or navigation history; dismiss the cookie notice if it blocks an unrelated step. Where a scenario requires a different state, it creates that state itself. A scenario passes only when every stated expectation is met; missing, blank, broken, mismatched, inaccessible or incorrect results are failures. The currently observed photo counts are Home 6, Places 15, People 8, Nature 19 and Things 6. These are content baselines, not permanent requirements; update approved test data when the photographer changes the galleries. Verify each photo is displayed and actually loaded, not just that its container exists. Avoid submitting live subscriptions, comments, reports or external posts: use a test environment or controlled interception with explicit authorization for submission scenarios. External accounts, advertisements and service availability are outside the site's control. 'Confirm' identifies behavior that exploration did not establish and must not be presented as an observed fact. For generated automation, follow the project instructions, use the existing seed, load test data from data/, and keep assertions in page-object verify methods.

## Test Scenarios

### 1. Home page and main menu

**Seed:** `src/tests/seed.spec.ts`

#### 1.1. Home page loads and displays every featured photograph

**File:** `src/tests/home-navigation.spec.ts`

**Steps:**
  1. Open the base URL in a fresh desktop browser.
    - expect: The Home heading, site title, tagline, header photograph and WordPress footer are displayed; the document title identifies Paul Grandjean Photography.
  2. Scroll through the featured gallery, checking each photo.
    - expect: Each featured photograph is visible and has loaded successfully; six were observed during exploration.
  3. Locate Subscribe for Updates on New Photos.
    - expect: The link is visible and points to /contact-me/.

#### 1.2. Main Menu navigates to every page

**File:** `src/tests/home-navigation.spec.ts`

**Steps:**
  1. Open Home and inspect the main menu.
    - expect: Home, Places, People, Nature, Things, Subscribe and About Me are present.
  2. Select each menu item in turn, returning to Home before selecting the next item.
    - expect: The destination headings and paths match: Home /, Places /places/, People /people/, Nature /nature/, Things /things/, Subscribe /contact-me/, About Me /about-2/.

#### 1.3. Header and browser history return to the expected page

**File:** `src/tests/home-navigation.spec.ts`

**Steps:**
  1. Open Home, select About Me, then select the site-title link.
    - expect: Home loads.
  2. Select Places, then select the header photograph.
    - expect: Home loads.
  3. Navigate from Home to Places and then People; press browser Back and then Forward.
    - expect: Back restores Places and Forward restores People.

#### 1.4. Mobile Main Menu opens closes and navigates

**File:** `src/tests/home-navigation.spec.ts`

**Steps:**
  1. Set a 390 by 844 viewport and open Home.
    - expect: The mobile Menu control is available and the page is usable without horizontal clipping.
  2. Open Menu, inspect its links, then close it.
    - expect: All seven main-menu links appear when opened and are hidden when closed.
  3. Reopen Menu and select People.
    - expect: The People page opens and its heading and gallery are accessible.

#### 1.5. Keyboard navigation and skip to content

**File:** `src/tests/home-navigation.spec.ts`

**Steps:**
  1. Open Home and navigate using Tab and Shift+Tab.
    - expect: Controls receive visible focus in a sensible order.
  2. Focus and activate Skip to content.
    - expect: Navigation reaches the main-content target, bypassing the header and main menu.

### 2. Places page

**Seed:** `src/tests/seed.spec.ts`

#### 2.1. Places page loads and every gallery photo is displayed

**File:** `src/tests/places.spec.ts`

**Steps:**
  1. Open Home and select Places in the main menu.
    - expect: /places/ loads with the Places heading and a populated gallery.
  2. Scroll through every gallery entry, inspecting the photo and associated caption.
    - expect: Every photo is visible and fully loaded, with its corresponding readable caption; 15 entries were observed.
  3. Select Subscribe for Updates on New Photos.
    - expect: The Subscribe page opens at /contact-me/.

#### 2.2. Places photo opens in viewer with correct caption

**File:** `src/tests/places.spec.ts`

**Steps:**
  1. Open Places and select its first gallery photo.
    - expect: The viewer opens the Fishing Boats of Riomaggiore image, displays its caption and 1 / 15 position, and provides Previous and Next controls.
  2. Press Escape.
    - expect: The viewer closes and the Places gallery remains usable.

### 3. People page

**Seed:** `src/tests/seed.spec.ts`

#### 3.1. People page loads and every gallery photo is displayed

**File:** `src/tests/people.spec.ts`

**Steps:**
  1. Open Home and select People in the main menu.
    - expect: /people/ loads with the People heading and a populated gallery.
  2. Scroll through every gallery entry and inspect each photograph and caption.
    - expect: Every photo is visible and fully loaded, with its corresponding readable caption; 8 entries were observed.
  3. Select Subscribe for Updates on New Photos.
    - expect: The Subscribe page opens at /contact-me/.

#### 3.2. People photo opens and closes

**File:** `src/tests/people.spec.ts`

**Steps:**
  1. Open People and select the first photograph.
    - expect: The viewer opens on the selected photograph with its corresponding position and caption.
  2. Close the viewer with Escape.
    - expect: The People gallery is shown and remains usable.

### 4. Nature page

**Seed:** `src/tests/seed.spec.ts`

#### 4.1. Nature page loads and every gallery photo is displayed

**File:** `src/tests/nature.spec.ts`

**Steps:**
  1. Open Home and select Nature in the main menu.
    - expect: /nature/ loads with the Nature heading and a populated gallery.
  2. Scroll through every gallery entry and inspect each photograph and caption.
    - expect: Every photo is visible and fully loaded, with its corresponding readable caption; 19 entries were observed.
  3. Select Subscribe for Updates on New Photos.
    - expect: The Subscribe page opens at /contact-me/.

#### 4.2. Nature photo opens and closes

**File:** `src/tests/nature.spec.ts`

**Steps:**
  1. Open Nature and select the first photograph.
    - expect: The viewer opens on the selected photograph with its corresponding position and caption.
  2. Close the viewer with Escape.
    - expect: The Nature gallery is shown and remains usable.

### 5. Things page

**Seed:** `src/tests/seed.spec.ts`

#### 5.1. Things page loads and every gallery photo is displayed

**File:** `src/tests/things.spec.ts`

**Steps:**
  1. Open Home and select Things in the main menu.
    - expect: /things/ loads with the Things heading and a populated gallery.
  2. Scroll through every gallery entry and inspect each photograph and caption.
    - expect: Every photo is visible and fully loaded, with its corresponding readable caption; 6 entries were observed.
  3. Select Subscribe for Updates on New Photos.
    - expect: The Subscribe page opens at /contact-me/.

#### 5.2. Things photo opens and closes

**File:** `src/tests/things.spec.ts`

**Steps:**
  1. Open Things and select the first photograph.
    - expect: The viewer opens on the selected photograph with its corresponding position and caption.
  2. Close the viewer with Escape.
    - expect: The Things gallery is shown and remains usable.

### 6. Photo viewer

**Seed:** `src/tests/seed.spec.ts`

#### 6.1. Viewer next and previous navigation

**File:** `src/tests/photo-viewer.spec.ts`

**Steps:**
  1. Open Places and select the first photo.
    - expect: The first photo, its caption and position 1 / 15 are displayed.
  2. Select Next, then Previous.
    - expect: The viewer advances to the second photo with its caption and 2 / 15 position, then returns to the first photo and 1 / 15.

#### 6.2. Home photo opens and closes in the viewer

**File:** `src/tests/photo-viewer.spec.ts`

**Steps:**
  1. Open Home and select a featured photo.
    - expect: The corresponding photo opens in the viewer.
  2. Press Escape.
    - expect: The viewer closes and returns to Home.

#### 6.3. Viewer comments

**File:** `src/tests/photo-viewer.spec.ts`

**Steps:**
  1. Open the first Places photograph.
    - expect: The selected photograph opens in the viewer.
  2. Open comments.
    - expect: Existing comments where present are displayed, and a signed-out visitor sees the prompt to log in to post a comment.
  3. Close comments and navigate to another photo.
    - expect: The viewer remains usable and any displayed comments relate to the selected photo. Do not post a comment.

#### 6.4. Viewer direct URL

**File:** `src/tests/photo-viewer.spec.ts`

**Steps:**
  1. Open a Places photo and record its carousel URL.
    - expect: The selected photograph opens in the viewer.
  2. Open the recorded URL in a new fresh context.
    - expect: Confirm whether the photo should open directly; the underlying gallery must remain usable.

### 7. Subscribe page

**Seed:** `src/tests/seed.spec.ts`

#### 7.1. Subscribe page and entry points

**File:** `src/tests/subscribe.spec.ts`

**Steps:**
  1. Open Home and select Subscribe from the main menu.
    - expect: /contact-me/ displays Subscribe, its mailing-list description, Name, Email and Comment fields marked required, and Submit.
  2. In separate fresh visits, select Subscribe for Updates from Home, a category gallery and About Me.
    - expect: Each link opens the same Subscribe page.

#### 7.2. Required fields prevent incomplete submissions

**File:** `src/tests/subscribe.spec.ts`

**Steps:**
  1. Open Subscribe and attempt to submit an empty form.
    - expect: The form does not successfully submit and identifies or focuses a missing required field.
  2. In independent fresh form visits, leave each of Name, Email and Comment empty in turn while filling the other fields; attempt submission.
    - expect: Each missing field prevents submission and is identified to the user. Protect the live site by intercepting or blocking any outbound submission.

#### 7.3. Malformed email is rejected and can be corrected

**File:** `src/tests/subscribe.spec.ts`

**Steps:**
  1. Open Subscribe, fill Name and Comment, enter a malformed email, and attempt Submit with outbound submissions blocked.
    - expect: The email is identified as invalid, the form remains available and entered values are retained.
  2. Correct the email without submitting.
    - expect: The field displays the corrected value and the other fields remain unchanged.

#### 7.4. Authorized valid submission and delivery failure

**File:** `src/tests/subscribe.spec.ts`

**Steps:**
  1. Only in an authorized test environment or with the live request safely intercepted, fill all fields with valid test data and submit once.
    - expect: Confirm the expected success response and message with the owner; the test must not submit data to the live site.
  2. In the same isolated environment, simulate a failed submission and retry after correcting the condition.
    - expect: Confirm expected error and retry behavior with the owner; failures must not be presented as successful submissions.

### 8. About Me page

**Seed:** `src/tests/seed.spec.ts`

#### 8.1. About Me biography portrait and contact details

**File:** `src/tests/about-page.spec.ts`

**Steps:**
  1. Open Home and select About Me.
    - expect: /about-2/ displays the About Me heading, biography, portrait and contact details; the portrait is visible and loaded.
  2. Select Subscribe for Updates on New Photos.
    - expect: The Subscribe page opens at /contact-me/.

### 9. Sharing cookies and site actions

**Seed:** `src/tests/seed.spec.ts`

#### 9.1. Cookie notice policy and persistence

**File:** `src/tests/site-actions.spec.ts`

**Steps:**
  1. Open Home in a fresh context.
    - expect: Privacy & Cookies text, Cookie Policy and Close and accept are visible; Cookie Policy points to Automattic's cookie policy.
  2. Select Close and accept, then reload and navigate to Places.
    - expect: The notice is dismissed and stays dismissed in the same context.
  3. Open Home in another fresh context.
    - expect: The notice appears again.

#### 9.2. Share links reference the current page

**File:** `src/tests/site-actions.spec.ts`

**Steps:**
  1. Open Places and locate Share with your friends.
    - expect: Facebook, X, LinkedIn and Email share links are visible.
  2. Inspect each share destination, using a controlled new window if needed without sending or posting.
    - expect: Social links correspond to their selected service and the Places page; the mailto link contains the page URL and relevant subject.
  3. Repeat the destination check on People, Nature, Things, Subscribe and About Me in fresh visits.
    - expect: Each share link refers to its own page, not another page.

#### 9.3. More options menu and external actions

**File:** `src/tests/site-actions.spec.ts`

**Steps:**
  1. Open Home and select More options.
    - expect: Site options opens with Paul Grandjean Photography, Copy shortlink, Manage subscriptions, Sign up, Log in and Report this content.
  2. Grant clipboard permission and select Copy shortlink.
    - expect: A short link for the current page is copied; confirm its exact format with the owner.
  3. In fresh visits inspect or follow the remaining actions only to their destination.
    - expect: Each points to its corresponding site or WordPress action; do not sign in, sign up, manage subscriptions or submit a report.

#### 9.4. Footer links and advertisement coexistence

**File:** `src/tests/site-actions.spec.ts`

**Steps:**
  1. Open Home and inspect the footer.
    - expect: Blog at WordPress.com and Do Not Sell or Share My Personal Information links point to their corresponding WordPress destinations.
  2. Open a page that currently displays an advertisement, without clicking it.
    - expect: The ad does not block navigation, form controls or page content; its specific content is not treated as a stable requirement.
