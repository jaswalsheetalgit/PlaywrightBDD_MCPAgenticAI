// Generated from: tests\features\changeName.feature
import { test } from "../../../tests/fixtures/fixtures.js";

test.describe('Change First Name and Last Name', () => {

  test('Verify user can update account information successfully', async ({ Given, When, Then, And, ecomChangePage, ecomLoginPage }) => { 
    await Given('I navigate to "https://ecommerce-playground.lambdatest.io/"', null, { ecomLoginPage }); 
    await When('I click on "My account"', null, { ecomLoginPage }); 
    await And('I enter email address "jaswalshhetal01@gmail.com"', null, { ecomLoginPage }); 
    await And('I enter password "Sheetal@1998"', null, { ecomLoginPage }); 
    await And('I click on "Login"', null, { ecomLoginPage }); 
    await When('I click on Edit your account information', null, { ecomChangePage }); 
    await And('I change first name to "John"', null, { ecomChangePage }); 
    await And('I change last name to "Doe"', null, { ecomChangePage }); 
    await And('I click on Continue button', null, { ecomChangePage }); 
    await Then('I should see the success message "Success: Your account has been successfully updated."', null, { ecomChangePage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\changeName.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://ecommerce-playground.lambdatest.io/\"","stepMatchArguments":[{"group":{"start":14,"value":"\"https://ecommerce-playground.lambdatest.io/\"","children":[{"start":15,"value":"https://ecommerce-playground.lambdatest.io/","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When I click on \"My account\"","stepMatchArguments":[{"group":{"start":11,"value":"\"My account\"","children":[{"start":12,"value":"My account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And I enter email address \"jaswalshhetal01@gmail.com\"","stepMatchArguments":[{"group":{"start":22,"value":"\"jaswalshhetal01@gmail.com\"","children":[{"start":23,"value":"jaswalshhetal01@gmail.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"And I enter password \"Sheetal@1998\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Sheetal@1998\"","children":[{"start":18,"value":"Sheetal@1998","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"And I click on \"Login\"","stepMatchArguments":[{"group":{"start":11,"value":"\"Login\"","children":[{"start":12,"value":"Login","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When I click on Edit your account information","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"And I change first name to \"John\"","stepMatchArguments":[{"group":{"start":23,"value":"\"John\"","children":[{"start":24,"value":"John","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And I change last name to \"Doe\"","stepMatchArguments":[{"group":{"start":22,"value":"\"Doe\"","children":[{"start":23,"value":"Doe","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And I click on Continue button","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then I should see the success message \"Success: Your account has been successfully updated.\"","stepMatchArguments":[{"group":{"start":33,"value":"\"Success: Your account has been successfully updated.\"","children":[{"start":34,"value":"Success: Your account has been successfully updated.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end