@smoke @e2e
Feature: End-to-end purchase flow
    As a customer
    I want to log in, see products, add one to the cart, checkout, and logout
    So that I can complete an order and leave the site securely

    Scenario: Standard user completes a purchase and logs out
        Given I am on the login page
        When I login as "standard"
        Then I should see the inventory page
        When I add "Sauce Labs Backpack" to the cart
        And I proceed to checkout with:
            | firstName | lastName | postalCode |
            | Jane      | Doe      | 75001      |
        Then I should see the order confirmation
        When I logout from the menu
        Then I should be on the login page
