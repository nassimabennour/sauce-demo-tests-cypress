export class InventoryPage {
  title = '.title';
  list = '.inventory_list';

  isLoaded() {
    cy.get(this.title).should('contain.text', 'Products');
    cy.get(this.list).should('be.visible');
    cy.get('.inventory_item').its('length').should('be.greaterThan', 0);
  }

  addToCartByName(name) {
    cy.addProductToCartByName(name);
  }

  openCart() {
    cy.get('.shopping_cart_link').click();
  }

  expectCartBadge(n) {
    cy.get('.shopping_cart_badge').should('have.text', String(n));
  }
}
