# Project rules for AI agents

## Project
You are working in a Playwright TypeScript automation project.
Follow these rules for every code change.

## Stack
- Playwright 1.56+ with TypeScript
- Node 20+
- Test runner: @playwright/test

## Folder structure
- `src/pages/` — Page Object classes (one file per page)
- `src/fixtures/` — Custom fixtures extending base test
- `src/utils/` — Pure helpers, no test logic
- `src/tests/` — Spec files, kept flat directly under this directory
- `data/` — JSON/CSV test data
- `specs/` — Planner output (Markdown plans)

## Test File Coding Conventions
Test files should:
- Import test from `src/fixtures/base.ts`, never from `@playwright/test` directly
- Use `test.describe` per feature area
- Use `test.step` for readability when a flow uses more than 1 page.
- File names: camel-case (`addToCart.spec.ts`)
- Use the `.spec.ts` extension
- Include clear, descriptive test names

Example:

test.describe('Login', () => {
  test('user can log in with valid credentials', async ({ page }) => {
  });
});

## Locator priority (STRICT — do not deviate)
1. `getByTestId` (attribute is `data-testid`)
2. `getByRole` with accessible name
3. `getByLabel` for form fields
4. `getByText` only for genuinely static UI text
5. CSS

## Assertion rules
- Use Playwright's built-in `expect` assertions.
- Web-first assertions only (`expect(locator).toBeVisible()`)
- No `page.waitForTimeout` — ever
- No `waitForSelector` — use locator auto-waiting
- Custom timeouts only when justified in a code comment

## Page Object Contract
- One class per page, extends `BasePage`
- All page object instances are created as fixtures in `src/fixtures/base.ts`
- For pages with many features and different actions, you may created page component page objects which are then contained in the parent page object.  For example, a `Tabe' component page object may be contained in a containing page object and that is initialized in the constructor. Always ask first if you're creating a page component page object.
- Constructor takes `page: Page`
- All locators declared as `readonly` in constructor
- Action methods return `Promise<void>` OR the next page object
- `expect()` calls inside page object methods named `verify<the thing it's verifying>`, the name of the verification should be clear from a end-user perspective, e.g. `verifyUserIsLoggedIn()`
- No business logic in tests — put it in page objects or helpers

## Test Organization
- Keep Playwright specs directly under `src/tests/`; do not create subdirectories for specs. `playwright.config.ts` must set `testDir` to `./src/tests`.
- You may create or modify files under `src/fixtures/` when needed for tests, including `src/fixtures/base.ts`.
- You may create `src/pages/` and add page objects there when a test needs reusable page-level actions or locators.
- Register page objects as fixtures in `src/fixtures/base.ts`.
- Keep fixture and page-object changes focused on the requested tests; do not add unrelated infrastructure.
- Verify-methods should be at the bottom of the page object and action methods such as 'clickOn', 'submitForm', 'fillInForm' or any other user actions should be above them towards the top.   Any helper or utility methods specific to only that page should be at the bottom and defined as 'private' and clearly labeled as a utlity in the method name.
- Avoid duplicated code as much as possible; extract common functionality into page objects or helper methods, utility functions, or shared fixture or base class methods.

## When adding a new test
- Keep test spec files directly inside `src/tests/` and use descriptive kebab-case names.
- Reuse existing page objects — do not create parallel infrastructure
- Load test data from `/data/`, not inline
- Tag tests with `@smoke`, `@regression`, as appropriate

## Forbidden

- Do not skip or comment out failing tests to make CI green
- Do not use `page.evaluate` unless there is no MCP tool alternative
- Do not commit `.env`, credentials, `storage-state.json`, or auth tokens
- Do not modify `playwright.config.ts` without asking
- Do not add new npm dependencies without asking
- Do not use `page.pause()` in committed code

## When you (the agent) are unsure

- Ask a clarifying question before generating code
- Prefer a smaller, focused change over a big refactor
- If a required file does not exist, ask before creating it