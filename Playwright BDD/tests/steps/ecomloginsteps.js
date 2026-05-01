
import { createBdd } from "playwright-bdd";
import {test} from '../fixtures/fixtures.js';

const { Given, When, Then } = createBdd(test);

Given('I navigate to {string}', async ({ecomLoginPage}, url) => {
  // Step: Given I navigate to "https://ecommerce-playground.lambdatest.io/"
  // From: ecomlogin.feature:6:5
  await ecomLoginPage.navigateToUrl(url);
});

When('I click on {string}', async ({ecomLoginPage}, button) => {
  // Step: When I click on "My Account" or "Login"
  // From: ecomlogin.feature:7:5 or ecomlogin.feature:10:5
  if (button.toLowerCase() === 'my account') {
    await ecomLoginPage.clickOnMyAccount();
  } else if (button.toLowerCase() === 'login') {
    await ecomLoginPage.clickOnSubmit();
  }
});

When('I enter email address {string}', async ({ecomLoginPage}, email) => {
  // Step: And I enter email address "pranav@test.roverautomation.com"
  // From: ecomlogin.feature:8:5
  await ecomLoginPage.enterEmailAddress(email);
});

When('I enter password {string}', async ({ecomLoginPage}, password) => {
  // Step: And I enter password "Test1234"
  // From: ecomlogin.feature:9:5
  await ecomLoginPage.enterPassword(password);
});

