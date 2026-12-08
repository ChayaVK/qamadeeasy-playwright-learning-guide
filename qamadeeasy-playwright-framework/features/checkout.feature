@checkout
Feature: Checkout

  Background:
    Given my cart is empty
    And my cart has these products:
      | product          | qty |
      | Pulse Buds Pro   | 1   |
      | Zen Mini Speaker | 2   |

  @smoke
  Scenario: A customer pays with UPI
    When I place the order, paying with "UPI"
    Then I see my order number
    And the order is saved with 2 lines, paid by "upi"

  Scenario: The address is checked before the order is placed
    When I open the checkout page
    And I change the address to:
      | Full name | A     |
      | PIN code  | 5600  |
      | Phone     | 98765 |
    And I try to place the order
    Then I see these errors:
      | field     | message                        |
      | Full name | Full name is required          |
      | PIN code  | PIN code must be 6 digits      |
      | Phone     | Phone number must be 10 digits |
