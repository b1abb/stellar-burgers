const bunName = 'Краторная булка N-200i';
const mainName = 'Биокотлета из марсианской Магнолии';
const sauceName = 'Соус Spicy-X';

describe('Страница конструктора бургера', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/ingredients', {
      fixture: 'ingredients.json'
    }).as('getIngredients');
    cy.intercept('GET', '**/api/auth/user', {
      fixture: 'user.json'
    }).as('getUser');
    cy.intercept('POST', '**/api/orders', {
      fixture: 'order.json'
    }).as('createOrder');
    cy.intercept('GET', '**/api/orders/all', {
      fixture: 'orders.json'
    }).as('getOrdersAll');
    cy.intercept('GET', '**/api/orders', {
      body: {
        success: true,
        orders: []
      }
    }).as('getProfileOrders');

    cy.visit('/');
    cy.wait('@getIngredients');
  });

  it('добавляет булку и начинку в конструктор', () => {
    cy.addIngredient(bunName);
    cy.addIngredient(mainName);

    cy.get('[data-cy=burger-constructor]').within(() => {
      cy.contains(`${bunName} (верх)`).should('exist');
      cy.contains(`${bunName} (низ)`).should('exist');
      cy.contains(mainName).should('exist');
    });
  });

  it('открывает модальное окно ингредиента и показывает его данные', () => {
    cy.contains(bunName).click();

    cy.get('#modals').contains('Детали ингредиента').should('exist');
    cy.get('#modals').contains(bunName).should('exist');
    cy.get('#modals').contains('Калории, ккал').should('exist');
    cy.get('#modals').contains('420').should('exist');
  });

  it('закрывает модальное окно ингредиента по крестику', () => {
    cy.contains(mainName).click();
    cy.get('#modals').contains(mainName).should('exist');

    cy.get('#modals').find('button').click();

    cy.get('#modals').contains(mainName).should('not.exist');
  });

  it('закрывает модальное окно ингредиента по оверлею', () => {
    cy.contains(sauceName).click();
    cy.get('#modals').contains(sauceName).should('exist');

    cy.get('#modals').children().last().click({ force: true });

    cy.get('#modals').contains(sauceName).should('not.exist');
  });

  it('создает заказ, показывает номер и очищает конструктор', () => {
    cy.setCookie('accessToken', 'Bearer test-access-token');
    cy.window().then((window) => {
      window.localStorage.setItem('refreshToken', 'test-refresh-token');
    });

    cy.reload();
    cy.wait('@getIngredients');
    cy.wait('@getUser');

    cy.addIngredient(bunName);
    cy.addIngredient(mainName);
    cy.addIngredient(sauceName);

    cy.contains('button', 'Оформить заказ').click();
    cy.wait('@createOrder');

    cy.get('#modals').contains('12345').should('exist');
    cy.get('#modals').contains('идентификатор заказа').should('exist');

    cy.get('#modals').find('button').click();
    cy.get('#modals').contains('12345').should('not.exist');

    cy.get('[data-cy=burger-constructor]').within(() => {
      cy.contains('Выберите начинку').should('exist');
      cy.contains('Выберите булки').should('exist');
    });
  });

  afterEach(() => {
    cy.clearCookie('accessToken');
    cy.window().then((window) => {
      window.localStorage.removeItem('refreshToken');
    });
  });
});
