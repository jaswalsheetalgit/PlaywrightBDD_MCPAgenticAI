import { test as base } from 'playwright-bdd';
import * as pages from './pages.js';
const { EcomLoginPage, EcomChangePage } = pages;

const createTestFunction = (pageclass) => async ({page}, use) => {
   await use(new pageclass(page));
}
// Extend the base test to include your Page Object
export const test = base.extend({
    ecomLoginPage: createTestFunction(EcomLoginPage),
    ecomChangePage: createTestFunction(EcomChangePage),
});
