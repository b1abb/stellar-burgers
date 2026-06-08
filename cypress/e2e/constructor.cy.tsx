const API_URL = 'https://norma.education-services.ru/api';

const bunName = 'Краторная булка N-200i';
const mainName = 'Биокотлета из марсианской Магнолии';
const sauceName = 'Соус Spicy-X';

const addIngredient = (name: string) => {
  cy.contains('li', name).contains('button', 'Добавить').click();
};

describe('Страница конструктора бургера', () => {
  beforeEach(() => {
    cy.intercept('GET', `${API_URL}/ingredients`, {
      fixture: 'ingredients.json'
    }).as('getIngredients');
    cy.intercept('GET', `${API_URL}/auth/user`, {
      fixture: 'user.json'
    }).as('getUser');
    cy.intercept('POST', `${API_URL}/orders`, {
      fixture: 'order.json'
    }).as('createOrder');
    cy.intercept('GET', `${API_URL}/orders/all`, {
      fixture: 'orders.json'
    }).as('getOrdersAll');
    cy.intercept('GET', `${API_URL}/orders`, {
      body: {
        success: true,
        orders: []
      }
    }).as('getProfileOrders');

    cy.visit('/');
    cy.wait('@getIngredients');
  });

  it('добавляет булку и начинку в конструктор', () => {
    addIngredient(bunName);
    addIngredient(mainName);

    cy.contains(`${bunName} (верх)`).should('exist');
    cy.contains(`${bunName} (низ)`).should('exist');
    cy.contains(mainName).should('exist');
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

    addIngredient(bunName);
    addIngredient(mainName);
    addIngredient(sauceName);

    cy.contains('button', 'Оформить заказ').click();
    cy.wait('@createOrder');

    cy.get('#modals').contains('12345').should('exist');
    cy.get('#modals').contains('идентификатор заказа').should('exist');

    cy.get('#modals').find('button').click();
    cy.get('#modals').contains('12345').should('not.exist');

    cy.contains('Выберите начинку').should('exist');
    cy.contains('Выберите булки').should('exist');
  });

  afterEach(() => {
    cy.clearCookie('accessToken');
    cy.window().then((window) => {
      window.localStorage.removeItem('refreshToken');
    });
  });
});
