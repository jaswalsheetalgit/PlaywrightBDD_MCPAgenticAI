// Generated from: tests\features\ecomlogin.feature
import { test } from "../../../tests/fixtures/fixtures.js";

test.describe('Login Functionality', () => {

  test('Verify user is able to login with valid credentials', async ({ Given, When, And, ecomLoginPage }) => { 
    await Given('I navigate to "https://ecommerce-playground.lambdatest.io/"', null, { ecomLoginPage }); 
    await When('I click on "My account"', null, { ecomLoginPage }); 
    await And('I enter email address "jaswalshhetal01@gmail.com"', null, { ecomLoginPage }); 
    await And('I enter password "Sheetal@1998"', null, { ecomLoginPage }); 
    await And('I click on "Login"', null, { ecomLoginPage }); 
  });

  test.describe('Verify user is not able to login with invalid credentials', () => {

    test('Example #1', async ({ Given, And, ecomLoginPage }) => { 
      await Given('I navigate to "https://ecommerce-playground.lambdatest.io/"', null, { ecomLoginPage }); 
      await And('I click on "My account"', null, { ecomLoginPage }); 
      await And('I enter email address "xzy@gmail.com"', null, { ecomLoginPage }); 
      await And('I enter password "TesMeTest"', null, { ecomLoginPage }); 
      await And('I click on "Login"', null, { ecomLoginPage }); 
    });

    test('Example #2', async ({ Given, And, ecomLoginPage }) => { 
      await Given('I navigate to "https://ecommerce-playground.lambdatest.io/"', null, { ecomLoginPage }); 
      await And('I click on "My account"', null, { ecomLoginPage }); 
      await And('I enter email address "srk@testerautomation.com"', null, { ecomLoginPage }); 
      await And('I enter password "Jawan123"', null, { ecomLoginPage }); 
      await And('I click on "Login"', null, { ecomLoginPage }); 
    });

    test('Example #3', async ({ Given, And, ecomLoginPage }) => { 
      await Given('I navigate to "https://ecommerce-playground.lambdatest.io/"', null, { ecomLoginPage }); 
      await And('I click on "My account"', null, { ecomLoginPage }); 
      await And('I enter email address "testergreat@123.com"', null, { ecomLoginPage }); 
      await And('I enter password "Tesrxyz123"', null, { ecomLoginPage }); 
      await And('I click on "Login"', null, { ecomLoginPage }); 
    });

    test('Example #4', async ({ Given, And, ecomLoginPage }) => { 
      await Given('I navigate to "https://ecommerce-playground.lambdatest.io/"', null, { ecomLoginPage }); 
      await And('I click on "My account"', null, { ecomLoginPage }); 
      await And('I enter email address "srk_jawan@test.com"', null, { ecomLoginPage }); 
      await And('I enter password "great123"', null, { ecomLoginPage }); 
      await And('I click on "Login"', null, { ecomLoginPage }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\ecomlogin.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://ecommerce-playground.lambdatest.io/\"","stepMatchArguments":[{"group":{"start":14,"value":"\"https://ecommerce-playground.lambdatest.io/\"","children":[{"start":15,"value":"https://ecommerce-playground.lambdatest.io/","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When I click on \"My account\"","stepMatchArguments":[{"group":{"start":11,"value":"\"My account\"","children":[{"start":12,"value":"My account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"And I enter email address \"jaswalshhetal01@gmail.com\"","stepMatchArguments":[{"group":{"start":22,"value":"\"jaswalshhetal01@gmail.com\"","children":[{"start":23,"value":"jaswalshhetal01@gmail.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"And I enter password \"Sheetal@1998\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Sheetal@1998\"","children":[{"start":18,"value":"Sheetal@1998","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"And I click on \"Login\"","stepMatchArguments":[{"group":{"start":11,"value":"\"Login\"","children":[{"start":12,"value":"Login","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":16,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://ecommerce-playground.lambdatest.io/\"","stepMatchArguments":[{"group":{"start":14,"value":"\"https://ecommerce-playground.lambdatest.io/\"","children":[{"start":15,"value":"https://ecommerce-playground.lambdatest.io/","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":15,"keywordType":"Context","textWithKeyword":"And I click on \"My account\"","stepMatchArguments":[{"group":{"start":11,"value":"\"My account\"","children":[{"start":12,"value":"My account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"And I enter email address \"xzy@gmail.com\"","stepMatchArguments":[{"group":{"start":22,"value":"\"xzy@gmail.com\"","children":[{"start":23,"value":"xzy@gmail.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"And I enter password \"TesMeTest\"","stepMatchArguments":[{"group":{"start":17,"value":"\"TesMeTest\"","children":[{"start":18,"value":"TesMeTest","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"And I click on \"Login\"","stepMatchArguments":[{"group":{"start":11,"value":"\"Login\"","children":[{"start":12,"value":"Login","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":24,"pickleLine":23,"tags":[],"steps":[{"pwStepLine":25,"gherkinStepLine":14,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://ecommerce-playground.lambdatest.io/\"","stepMatchArguments":[{"group":{"start":14,"value":"\"https://ecommerce-playground.lambdatest.io/\"","children":[{"start":15,"value":"https://ecommerce-playground.lambdatest.io/","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":26,"gherkinStepLine":15,"keywordType":"Context","textWithKeyword":"And I click on \"My account\"","stepMatchArguments":[{"group":{"start":11,"value":"\"My account\"","children":[{"start":12,"value":"My account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"And I enter email address \"srk@testerautomation.com\"","stepMatchArguments":[{"group":{"start":22,"value":"\"srk@testerautomation.com\"","children":[{"start":23,"value":"srk@testerautomation.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":28,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"And I enter password \"Jawan123\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Jawan123\"","children":[{"start":18,"value":"Jawan123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"And I click on \"Login\"","stepMatchArguments":[{"group":{"start":11,"value":"\"Login\"","children":[{"start":12,"value":"Login","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":32,"pickleLine":24,"tags":[],"steps":[{"pwStepLine":33,"gherkinStepLine":14,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://ecommerce-playground.lambdatest.io/\"","stepMatchArguments":[{"group":{"start":14,"value":"\"https://ecommerce-playground.lambdatest.io/\"","children":[{"start":15,"value":"https://ecommerce-playground.lambdatest.io/","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":34,"gherkinStepLine":15,"keywordType":"Context","textWithKeyword":"And I click on \"My account\"","stepMatchArguments":[{"group":{"start":11,"value":"\"My account\"","children":[{"start":12,"value":"My account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"And I enter email address \"testergreat@123.com\"","stepMatchArguments":[{"group":{"start":22,"value":"\"testergreat@123.com\"","children":[{"start":23,"value":"testergreat@123.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":36,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"And I enter password \"Tesrxyz123\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Tesrxyz123\"","children":[{"start":18,"value":"Tesrxyz123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":37,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"And I click on \"Login\"","stepMatchArguments":[{"group":{"start":11,"value":"\"Login\"","children":[{"start":12,"value":"Login","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":40,"pickleLine":25,"tags":[],"steps":[{"pwStepLine":41,"gherkinStepLine":14,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://ecommerce-playground.lambdatest.io/\"","stepMatchArguments":[{"group":{"start":14,"value":"\"https://ecommerce-playground.lambdatest.io/\"","children":[{"start":15,"value":"https://ecommerce-playground.lambdatest.io/","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":42,"gherkinStepLine":15,"keywordType":"Context","textWithKeyword":"And I click on \"My account\"","stepMatchArguments":[{"group":{"start":11,"value":"\"My account\"","children":[{"start":12,"value":"My account","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":43,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"And I enter email address \"srk_jawan@test.com\"","stepMatchArguments":[{"group":{"start":22,"value":"\"srk_jawan@test.com\"","children":[{"start":23,"value":"srk_jawan@test.com","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"And I enter password \"great123\"","stepMatchArguments":[{"group":{"start":17,"value":"\"great123\"","children":[{"start":18,"value":"great123","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":45,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"And I click on \"Login\"","stepMatchArguments":[{"group":{"start":11,"value":"\"Login\"","children":[{"start":12,"value":"Login","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end