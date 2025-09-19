Feature: Log in and Log out

  Scenario: User logs in with valid credentials
    Given I am at the login page
    When I enter the username as "tomsmith" and password as "SuperSecretPassword!"
    And I click the login button
    Then I should be redirected to secure area with flash message "You logged into a secure area!"

    Scenario: User logs in with invalid username
        Given I am at the login page
        When I enter the username as "Tommy" and password as "SuperPassword"
        And I click the login button
        Then I should not be redirected to secure area with flash message "Your username is invalid!"

    Scenario: User logs in with invalid password
        Given I am at the login page
        When I enter the username as "tomsmith" and password as "Super"
        And I click the login button
        Then I should not be redirected to secure area with flash message "Your password is invalid!"
        