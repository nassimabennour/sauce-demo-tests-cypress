export class CartPage {
  checkout() {
    cy.get('[data-test="checkout"]').click();
  }
}
