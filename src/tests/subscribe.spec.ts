import { test, expect } from '../fixtures/base';

test.describe('Subscribe', () => {
  test('Navigation to Subscribe @smoke', async ({ homePage, subscribePage }) => {
    await homePage.goto();

    await test.step('Select Subscribe from main menu', async () => {
      await homePage.clickSubscribe();
      await subscribePage.expectURLPath();
      await subscribePage.expectSubscribePageLoaded();
    });
  });

  test('Subscribe link from home page @regression', async ({ homePage, subscribePage }) => {
    await homePage.goto();

    await test.step('Click Subscribe for Updates link', async () => {
      await homePage.subscribeButton.click();
      await subscribePage.expectURLPath();
      await subscribePage.expectSubscribePageLoaded();
    });
  });

  test('Required fields validation @regression', async ({ homePage, subscribePage }) => {
    await homePage.goto();
    await homePage.clickSubscribe();

    await test.step('Submit empty form', async () => {
      await subscribePage.submitEmptyForm();
      // Browser's native validation should prevent submission
      await expect(subscribePage.page).toHaveURL('**/contact-me/**');
    });

    await test.step('Fill name and email, leave comment empty', async () => {
      await subscribePage.fillForm('Test User', 'test@example.com', '');
      await subscribePage.submitForm();
      // Should still be on subscribe page due to required fields
      await expect(subscribePage.page).toHaveURL('**/contact-me/**');
    });
  });

  test('Invalid email validation @regression', async ({ homePage, subscribePage }) => {
    await homePage.goto();
    await homePage.clickSubscribe();

    await test.step('Enter invalid email format', async () => {
      await subscribePage.fillForm('Test User', 'invalid-email', 'Test comment');
      await subscribePage.submitForm();
      // Browser validation should prevent submission
      await expect(subscribePage.page).toHaveURL('**/contact-me/**');
    });

    await test.step('Correct email to valid format', async () => {
      await subscribePage.clearField(subscribePage.emailField);
      await subscribePage.emailField.fill('valid@example.com');
      // Field should clear validation error
      await expect(subscribePage.emailField).toHaveValue('valid@example.com');
    });
  });
});
