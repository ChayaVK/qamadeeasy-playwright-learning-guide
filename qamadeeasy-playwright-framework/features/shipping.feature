@cart
Feature: Shipping charges
  Carts under Rs. 999 pay Rs. 49 shipping; from Rs. 999 shipping is free.

  Background:
    Given my cart is empty

  Scenario Outline: <qty> × <product> ships for <shipping>
    Given my cart has <qty> × "<product>"
    When I open my cart
    Then the shipping shows "<shipping>"

    Examples:
      | product             | qty | shipping |
      | Kite USB-C Cable 2m | 1   | ₹49      |
      | Kite USB-C Cable 2m | 2   | ₹49      |
      | Zen Mini Speaker    | 1   | Free     |
