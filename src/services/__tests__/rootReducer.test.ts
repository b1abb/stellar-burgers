import { rootReducer } from '../store';

describe('rootReducer', () => {
  test('возвращает начальное состояние стора', () => {
    expect(rootReducer(undefined, { type: 'UNKNOWN_ACTION' })).toEqual({
      ingredients: {
        ingredients: [],
        isLoading: false,
        error: null
      },
      burgerConstructor: {
        bun: null,
        ingredients: []
      },
      order: {
        orderRequest: false,
        orderModalData: null,
        error: null
      },
      feed: {
        orders: [],
        total: 0,
        totalToday: 0,
        isLoading: false,
        error: null
      },
      profileOrders: {
        orders: [],
        isLoading: false,
        error: null
      },
      orderInfo: {
        order: null,
        isLoading: false,
        error: null
      },
      auth: {
        user: null,
        isAuthChecked: false,
        loginRequest: false,
        registerRequest: false,
        userRequest: false,
        updateUserRequest: false,
        logoutRequest: false,
        passwordRequest: false,
        loginError: null,
        registerError: null,
        userError: null,
        updateUserError: null,
        passwordError: null
      }
    });
  });
});
