Feature: Login Functionality

  Verify that a user can log in with valid and invalid credentials


  Scenario: Verify user is able to login with valid credentials
    Given I navigate to "https://ecommerce-playground.lambdatest.io/"
    When I click on "My account"
    And I enter email address "jaswalshhetal01@gmail.com"
    And I enter password "Sheetal@1998"
    And I click on "Login"

  Scenario Outline: Verify user is not able to login with invalid credentials
    Given I navigate to "https://ecommerce-playground.lambdatest.io/"
    And I click on "My account"
    And I enter email address "<emailaddress>"
    And I enter password "<password>"
    And I click on "Login"

    Examples:
      | emailaddress                | password   |
      | xzy@gmail.com               | TesMeTest  |
      | srk@testerautomation.com    | Jawan123   |
      | testergreat@123.com         | Tesrxyz123 |
      | srk_jawan@test.com          | great123   |


