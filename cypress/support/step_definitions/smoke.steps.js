import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { LoginPage } from '../pageObjects/LoginPage';
import { InventoryPage } from '../pageObjects/InventoryPage';
import { CartPage } from '../pageObjects/CartPage';
import { CheckoutPage } from '../pageObjects/CheckoutPage';
import { Menu } from '../pageObjects/Menu';

const loginPage = new LoginPage();
const inventory = new InventoryPage();
const cart = new CartPage();
const checkout = new CheckoutPage();
const menu = new Menu();

/* ---------- Login ---------- */
Given('I am on the login page', () => {
  loginPage.open();
});

When('I login as {string}', (userKey) => {
  cy.loginAs(userKey);
});

Then('I should see the inventory page', () => {
  inventory.isLoaded();
});

/* ---------- Cart & Checkout ---------- */
When('I add {string} to the cart', (productName) => {
  inventory.addToCartByName(productName);
  inventory.expectCartBadge(1);
});

When('I proceed to checkout with:', (dataTable) => {
  const [row] = dataTable.hashes();

  const firstName = row.firstName ?? row.firstname;
  const lastName = row.lastName ?? row.lastname;
  const postalCode = row.postalCode ?? row.postalcode;

  if (!firstName || !lastName || !postalCode) {
    throw new Error(`Missing checkout data: ${JSON.stringify(row)}`);
  }

  inventory.openCart();
  cart.checkout();
  checkout.fillStepOne({ firstName, lastName, postalCode });
  checkout.expectOverview();
  checkout.finish();
});

Then('I should see the order confirmation', () => {
  checkout.expectConfirmation();
});

/* ---------- Logout ---------- */
When('I logout from the menu', () => {
  menu.open();
  menu.logout();
});

Then('I should be on the login page', () => {
  cy.assertLoginPage();
});
