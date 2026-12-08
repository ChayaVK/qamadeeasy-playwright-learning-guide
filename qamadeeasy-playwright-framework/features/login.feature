@logged-out
Feature: Logging in
  As a customer of the QAMadeEasy Shop
  I want to log in with my email and password
  So that I can see my cart and my orders

  Background:
    Given I am on the login page

  @smoke
  Scenario: A customer logs in with the right password
    When I log in with my email and password
    Then I am taken to the products page
    And the header greets me

  Scenario: A wrong password is refused
    When I log in with my email and the password "Wrong@123"
    Then I see the error "Email or password is incorrect"
    And I am still on the login page
