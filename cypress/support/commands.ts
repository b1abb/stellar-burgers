Cypress.Commands.add('addIngredient', (name: string) => {
  cy.contains('li', name).contains('button', 'Добавить').click();
});

declare global {
  namespace Cypress {
    interface Chainable {
      addIngredient(name: string): Chainable<void>;
    }
  }
}

export {};
