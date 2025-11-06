export class Menu {
  open() {
    cy.get('#react-burger-menu-btn').click();
    cy.get('#logout_sidebar_link').should('be.visible');
  }
  logout() {
    cy.get('#logout_sidebar_link').click();
  }
}
