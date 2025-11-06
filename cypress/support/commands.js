// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// ---- Login with users from fixtures ----
Cypress.Commands.add('loginAs', (userKey) => {
  cy.fixture('users').then((users) => {
    const u = users[userKey];
    cy.visit('/');
    cy.get('[data-test="username"]').type(u.username);
    cy.get('[data-test="password"]').type(u.password, { log: false });
    cy.get('[data-test="login-button"]').click();
  });
});

// ---- Add specific product to cart by product name ----
Cypress.Commands.add('addProductToCartByName', (name) => {
  cy.get('.inventory_item')
    .contains('.inventory_item_name', name)
    .parents('.inventory_item')
    .within(() => {
      cy.get('[data-test^="add-to-cart"]').click();
    });
});

// ---- Proceed through checkout with info ----
Cypress.Commands.add(
  'checkoutWithInfo',
  ({ firstName, lastName, postalCode }) => {
    cy.get('[data-test="firstName"]').type(firstName);
    cy.get('[data-test="lastName"]').type(lastName);
    cy.get('[data-test="postalCode"]').type(postalCode);
    cy.get('[data-test="continue"]').click();
  }
);

// (utility) assert at login page
Cypress.Commands.add('assertLoginPage', () => {
  cy.url().should('include', 'saucedemo');
  cy.get('[data-test="username"]').should('be.visible');
  cy.get('[data-test="password"]').should('be.visible');
});
