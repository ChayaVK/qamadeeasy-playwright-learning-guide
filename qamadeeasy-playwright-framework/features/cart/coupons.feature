@cart
Feature: Coupons in the cart
  Customers can enter one coupon code on the cart page.
  Every coupon has its own rules: a percentage or a fixed amount off,
  and sometimes a minimum cart value.

  Background:
    Given my cart is empty

  @smoke
  Scenario: QA10 takes 10% off
    Given my cart has 2 × "Pulse Buds Pro"
    When I apply the coupon "QA10"
    Then the coupon message says "QA10 applied"
    And the discount is 10% of the subtotal

  Scenario Outline: <code> on <qty> × <product>
    Given my cart has <qty> × "<product>"
    When I apply the coupon "<code>"
    Then the coupon message says "<message>"
    And the total is ₹<total>

    Examples: Coupons that work
      | code       | product          | qty | total | message            |
      | QA10       | Pulse Buds Pro   | 1   | 6299  | QA10 applied       |
      | FLAT500    | Pulse Buds Pro   | 1   | 6499  | FLAT500 applied    |
      | WELCOME100 | Zen Mini Speaker | 1   | 1899  | WELCOME100 applied |

    Examples: Coupons that are refused
      | code      | product          | qty | total | message                                      |
      | FLAT500   | Zen Mini Speaker | 1   | 1999  | This coupon needs a cart of Rs. 4999 or more |
      | EXPIRED20 | Zen Mini Speaker | 1   | 1999  | This coupon has expired                      |
      | SAVE99    | Zen Mini Speaker | 1   | 1999  | Coupon code is not valid                     |
