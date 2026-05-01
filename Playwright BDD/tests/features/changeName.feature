Feature: Change First Name and Last Name


  Scenario: Verify user can update account information successfully
    Given I navigate to "https://ecommerce-playground.lambdatest.io/"
    When I click on "My account"
    And I enter email address "jaswalshhetal01@gmail.com"
    And I enter password "Sheetal@1998"
    And I click on "Login"
    When I click on Edit your account information
    And I change first name to "John"
    And I change last name to "Doe"
    And I click on Continue button
    Then I should see the success message "Success: Your account has been successfully updated."