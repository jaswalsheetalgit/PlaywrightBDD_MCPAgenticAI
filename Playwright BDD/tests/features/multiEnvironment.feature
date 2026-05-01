
Feature: Verify login with different enviroment

  Feature Description

  Verify user is able to login with dev, qa, and prod
  

  Scenario: Verify user is able to login with dev, qa, and prod
    Given I navigate to home page
    When I click on My account
    And I enter E-Mail Address and Password
    And I click on "Login"

    