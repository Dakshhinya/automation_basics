Feature: Log in and Log out

  Scenario: User logs in with valid credentials
    Given I am at the login page
    When I enter the username as "tomsmith" and password as "SuperSecretPassword!"
    And I click the login button
    Then I should be redirected to secure area with flash message "You logged into a secure area!"