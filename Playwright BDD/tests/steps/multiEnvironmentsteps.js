import { createBdd } from "playwright-bdd";
import {test} from '../fixtures/fixtures.js';

const { Given, When, Then } = createBdd(test);

/**
 * Environment variables with fallback defaults
 * Reads from .env.${ENV} files in the env/ folder
 * Falls back to hardcoded defaults if not set
 */
const getEnvVariables = () => ({
  URL: process.env.URL || 'https://ecommerce-playground.lambdatest.io/',
  EMAIL: process.env.EMAIL || 'qaenv@testroverautomation.com',
  PASSWORD: process.env.PASSWORD || 'Testqa1234'
});

Given('I navigate to home page', async ({ecomLoginPage}) => {
  // Step: Given I navigate to home page
  // From: tests\features\multiEnvironment.feature:8:5
  const env = getEnvVariables();
  console.log(`🌐 Environment URL: ${env.URL}`);
  await ecomLoginPage.navigateToUrl(env.URL);
});

When('I click on My account', async ({ecomLoginPage}) => {
  // Step: And I click on My account
  // From: tests\features\multiEnvironment.feature:9:5
  console.log(`🔘 Clicking on My Account`);
  await ecomLoginPage.clickOnMyAccount();
});

When('I enter E-Mail Address and Password', async ({ecomLoginPage}) => {
  // Step: And I enter E-Mail Address and Password
  // From: tests\features\multiEnvironment.feature:10:5
  const env = getEnvVariables();
  console.log(`✉️  Using Email: ${env.EMAIL}`);
  console.log(`🔐 Using Password: ****${env.PASSWORD.slice(-4)}`);
  await ecomLoginPage.enterEmailAddress(env.EMAIL);
  await ecomLoginPage.enterPassword(env.PASSWORD);
});

When('I click on submit button', async ({ecomLoginPage}) => {
  // Step: When I click on submit button
  // From: tests\features\multiEnvironment.feature:11:5
  console.log(`📤 Clicking Submit Button`);
  await ecomLoginPage.clickOnSubmit();
});
