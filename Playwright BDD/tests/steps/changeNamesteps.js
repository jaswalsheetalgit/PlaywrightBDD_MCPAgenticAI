import { createBdd } from "playwright-bdd";
import {test} from '../fixtures/fixtures.js';


const { Given, When, Then } = createBdd(test);

When('I click on Edit your account information', async ({ecomChangePage}) => {
  // Step: When I click on Edit your account information
  // From: tests\features\changeName.feature:9:5
  await ecomChangePage.clickOnEditMyAccount();
});

When('I change first name to {string}', async ({ecomChangePage}, firstName) => {
  // Step: And I change first name to "John"
  // From: tests\features\changeName.feature:10:5
  await ecomChangePage.changeFirstName(firstName);
});

When('I change last name to {string}', async ({ecomChangePage}, lastName) => {
  // Step: And I change last name to "Doe"
  // From: tests\features\changeName.feature:11:5
  await ecomChangePage.changeLastName(lastName);
});

When('I click on Continue button', async ({ecomChangePage}) => {
  // Step: And I click on Continue button
  // From: tests\features\changeName.feature:12:5
  await ecomChangePage.clickOnContinueButton();
});

Then('I should see the success message {string}', async ({ecomChangePage}, message) => {
  // Step: Then I should see the success message "Success: Your account has been successfully updated."
  // From: tests\features\changeName.feature:14:5
  const isVisible = await ecomChangePage.verifySuccessMessage();
  if (!isVisible) {
    throw new Error(`Success message is not visible. Expected: "${message}"`);
  }
});