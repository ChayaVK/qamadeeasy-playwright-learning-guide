@admin
Feature: New products appear in the shop

  @removes-product
  Scenario: A product the admin creates can be found by customers
    Given the admin has created this product:
      """json
      {
        "name": "Echo Desk Speaker",
        "price": 2499,
        "category": "Audio",
        "stock": 5
      }
      """
    When I search for "Echo Desk Speaker"
    Then I see 1 product
    And the product "Echo Desk Speaker" costs ₹2499
