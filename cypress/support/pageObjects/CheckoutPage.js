export class CheckoutPage {
  fillStepOne({ firstName, lastName, postalCode }) {
    cy.checkoutWithInfo({ firstName, lastName, postalCode });
  }
  expectOverview() {
    cy.contains('.title', 'Checkout: Overview').should('be.visible');
  }
  finish() {
    cy.get('[data-test="finish"]').click();
  }
  expectConfirmation() {
    cy.get('.complete-header').should('contain.text', 'Thank you for your order');
    cy.get('[data-test="back-to-products"]').should('be.visible');
  }
}
