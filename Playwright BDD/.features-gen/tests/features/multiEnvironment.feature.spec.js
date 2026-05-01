// Generated from: tests\features\multiEnvironment.feature
import { test } from "../../../tests/fixtures/fixtures.js";

test.describe('Verify login with different enviroment', () => {

  test('Verify user is able to login with dev, qa, and prod', async ({ Given, When, And, ecomLoginPage }) => { 
    await Given('I navigate to home page', null, { ecomLoginPage }); 
    await When('I click on My account', null, { ecomLoginPage }); 
    await And('I enter E-Mail Address and Password', null, { ecomLoginPage }); 
    await And('I click on "Login"', null, { ecomLoginPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\multiEnvironment.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":9,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given I navigate to home page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When I click on My account","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And I enter E-Mail Address and Password","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And I click on \"Login\"","stepMatchArguments":[{"group":{"start":11,"value":"\"Login\"","children":[{"start":12,"value":"Login","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end