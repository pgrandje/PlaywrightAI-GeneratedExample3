# Paul Grandjean Photography test plan

## Scope and setup

- Site: https://paulgrandjeanphotography.com/
- Explored on 2026-12-04 as a signed-out visitor. The site and its third-party services may change.
- Start each test with a fresh browser context at the home page. Accept the cookie notice when it blocks the interaction; use a fresh context for cookie tests.
- Run the core navigation and gallery tests on desktop and a narrow mobile viewport. On mobile, open **Menu** before selecting a main-menu item.
- The observed gallery counts below are a baseline, not a claim that the collection can never change. Update the approved baseline when photographs are intentionally added or removed.
- For image checks, inspect every gallery item, including items below the fold. Scroll each into view to trigger lazy loading; verify that its image is visible and has successfully loaded, not merely that the gallery container exists. Check the expected number of items first so a missing image cannot pass through an empty or shortened list. Report the failing image and caption.
- Do not create real subscriptions, post comments, or publish shares during routine runs. Use an authorized staging environment or a controlled test account and inbox for state-changing tests.

## Home and main navigation

### Home page and featured photographs @smoke

1. Open the home page.
2. Verify the page title, **Home** heading, site name, tagline, header photograph, main menu, and footer are displayed.
3. Verify all six observed featured photographs are visible and loaded, scrolling as needed.
4. Verify **Subscribe for Updates on New Photos** is displayed.

### Return home from another page @regression

1. Select **About Me** in the main menu, then select **Home**.
2. Verify the URL is `/` and the **Home** heading and featured photographs are displayed.
3. Repeat from another page using the site-title link, and again using the header photograph link. Each returns to the home page.

### Browser history @regression

1. Navigate from Home to Places and then People through the main menu.
2. Use browser Back and Forward.
3. Verify the URL and corresponding heading and gallery return to Places and then People without a blank or stale page.

### Mobile menu @regression

1. At a narrow viewport, verify **Menu** is displayed and activate it.
2. Verify Home, Places, People, Nature, Things, Subscribe, and About Me are available.
3. Activate **Menu** again and verify the menu collapses; reopen it and select a category.
4. Verify the selected page loads, its heading is visible, and the page can be scrolled without content or controls being cut off.

### Skip to content and keyboard navigation @regression

1. Navigate the page using Tab and activate **Skip to content**.
2. Verify navigation moves to the main content rather than leaving the visitor in the menu.
3. Use keyboard navigation to reach and activate main-menu links, subscription controls, and gallery/viewer controls.
4. Verify focus is visible and controls can be operated without a mouse. Record inaccessible controls as defects.

## Category galleries: separate main-menu tests

Each test below starts on Home, selects the named **main-menu item** rather than navigating directly to the destination, verifies the destination URL and heading, and individually checks **every** gallery image for visibility and successful loading. Gallery counts refer to gallery items only, excluding the header and full-screen viewer.

### Places: main menu loads every image @smoke

1. Select **Places** in the main menu.
2. Verify the URL is `/places/` and the **Places** heading and gallery are displayed.
3. Verify the 15 observed gallery items are present, including **Fishing Boats of Riomaggiore, Cinque Terre, Italy** and **Boat in Trogir Bay, Croatia**.
4. Scroll through the complete gallery and verify every one of the 15 images is visible and loaded, with its corresponding caption.

### People: main menu loads every image @smoke

1. Select **People** in the main menu.
2. Verify the URL is `/people/` and the **People** heading and gallery are displayed.
3. Verify the 8 observed gallery items are present, including **Conversation at the Castle Cafe, Prague** and **Celebrating with Flare, Rijeka, Croatia**.
4. Scroll through the complete gallery and verify every one of the 8 images is visible and loaded, with its corresponding caption.

### Nature: main menu loads every image @smoke

1. Select **Nature** in the main menu.
2. Verify the URL is `/nature/` and the **Nature** heading and gallery are displayed.
3. Verify the 19 observed gallery items are present, including **Tropical Stream, Kauai, Hawaii** and **Haystack Rock, Olympic National Park, Washington**.
4. Scroll through the complete gallery and verify every one of the 19 images is visible and loaded, with its corresponding caption.

### Things: main menu loads every image @smoke

1. Select **Things** in the main menu.
2. Verify the URL is `/things/` and the **Things** heading and gallery are displayed.
3. Verify the 6 observed gallery items are present, including **Lemons, Cinque Terre, Italy** and **Ashtray and Sugar, Prague, Czech Republic**.
4. Scroll through the complete gallery and verify every one of the 6 images is visible and loaded, with its corresponding caption.

## Photo viewer

### Open a photo from each gallery and Home @regression

1. Separately visit Home, Places, People, Nature, and Things.
2. On each page, select a photo near the beginning and, in a separate run, one further down the gallery.
3. Verify the full-screen viewer opens on the selected photograph, the photograph loads, and the corresponding caption and slide position are shown.

### Viewer next, previous, and boundaries @regression

1. Open the first Places photograph; verify its caption and position are **1 / 15**.
2. Select **Next slide** and verify the next photograph, caption, position, and URL fragment change together.
3. Select **Previous slide** and verify the original photograph, caption, and position return.
4. Exercise previous on the first photograph and next on the last photograph. Verify the viewer remains usable and reflects its actual boundary or wraparound behavior; confirm the intended behavior with the site owner if unclear.

### Viewer keyboard and close @regression

1. Open a gallery image and exercise the available previous/next controls with the keyboard.
2. Press Escape; verify the viewer closes and the originating gallery remains usable.
3. Reopen an image and use the viewer's close control; verify the same result and that focus is returned to a sensible location.
4. Repeat on a narrow viewport and verify the image and controls remain usable.

### Photo metadata and comments @regression

1. Open a gallery image and select **Toggle photo metadata visibility**; verify available metadata appears, then select it again and verify it is hidden.
2. Select **Toggle photo comments visibility**; verify the comments area opens and can be closed.
3. As a signed-out visitor, verify the prompt to log in before posting a comment. Where a photo has existing comments, verify they appear against the correct photo.
4. With an authorized test account in a safe environment, verify login and comment submission, including validation and the resulting comment. Do not post to the live site during routine testing.

## Subscribe

### Navigation to Subscribe @smoke

1. Select **Subscribe** in the main menu.
2. Verify `/contact-me/`, the **Subscribe** heading, introductory text, and the Name, Email, Comment, and Submit controls.
3. Separately select **Subscribe for Updates on New Photos** from Home, each category page, and About Me; verify each reaches the same Subscribe page.

### Required fields and invalid email @regression

1. Submit the empty form; verify submission is blocked and required-field feedback is available.
2. Repeat with each of Name, Email, and Comment individually empty while the other fields are populated.
3. Enter a malformed email with the other required fields populated and submit; verify submission is blocked with email validation feedback.
4. Correct the invalid value and verify the validation state clears. Do not submit a complete form on the live site.

### Valid subscription and submission failure @regression

1. In an authorized staging environment, complete all required fields using a controlled test address and submit.
2. Verify a clear success confirmation and, where available, that the request reaches the intended test inbox or subscription system exactly once.
3. In a controlled failure scenario, submit the form and verify a meaningful error is shown, success is not falsely reported, and the visitor can retry without losing their input.
4. Confirm any email confirmation or duplicate-subscription behavior against the actual service configuration.

## About Me

### About page @smoke

1. Select **About Me** in the main menu.
2. Verify `/about-2/`, the **About Me** heading, biography, contact information, and photograph are displayed; verify the photograph loads.
3. Select the subscription link and verify the Subscribe page opens.

## Sharing, privacy, and site actions

### Share links @regression

1. On each category page, Subscribe, and About Me, locate **Share with your friends**.
2. Separately activate Facebook, X, and LinkedIn; verify the appropriate sharing destination opens in a new window and references the originating page. Stop before publishing or signing in.
3. Activate Email; verify the `mailto:` target contains the originating page URL and an appropriate subject. Do not send an email.

### Cookie notice and policy @regression

1. In a fresh context, verify the privacy and cookies notice, **Close and accept**, and **Cookie Policy** link are available.
2. Verify the policy link points to the cookie policy without accepting cookies on behalf of the visitor.
3. Select **Close and accept**, verify the notice disappears, then reload and navigate to another page; verify the choice persists within the browser context.

### Footer links @regression

1. Verify **Blog at WordPress.com.** and **Do Not Sell or Share My Personal Information** appear in the footer.
2. Activate each link separately and verify it reaches the corresponding WordPress destination. Stop before making any privacy or account changes.

### Site actions menu @regression

1. Select **More options** and verify the site options menu opens with the site-name, **Copy shortlink**, **Manage subscriptions**, **Sign up**, **Log in**, and **Report this content** actions.
2. Select **Copy shortlink** with clipboard permission and verify the copied link points to the current page.
3. Verify the account, subscription-management, site-name, and report actions lead to their respective destinations or prompts; do not submit a report or create an account.
4. Dismiss or toggle the menu and verify it closes and the page remains usable.

## Cross-cutting checks

- Repeat critical navigation, image loading, form validation, and viewer interactions on supported browser engines and desktop/mobile viewport sizes.
- Check that controls, captions, and form feedback are readable, not obscured, and usable when zoomed; record keyboard or accessibility failures rather than silently skipping them.
- Treat failures of external services separately from failures of the site. Capture the page, action, failed image or destination, and browser in each result.
