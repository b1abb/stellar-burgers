import reducer, {
  addIngredient,
  clearConstructor,
  moveIngredient,
  removeIngredient
} from './burgerConstructorSlice';
import { bun, main, sauce } from '../../test/ingredients';

describe('burgerConstructor reducer', () => {
  test('добавляет булку и начинку', () => {
    let state = reducer(undefined, addIngredient(bun));
    state = reducer(state, addIngredient(main));

    expect(state.bun?.name).toBe(bun.name);
    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0]).toMatchObject(main);
    expect(state.ingredients[0].id).toBeDefined();
  });

  test('удаляет ингредиент из начинки', () => {
    let state = reducer(undefined, addIngredient(main));
    state = reducer(state, addIngredient(sauce));

    const ingredientId = state.ingredients[0].id;
    state = reducer(state, removeIngredient(ingredientId));

    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0].name).toBe(sauce.name);
  });

  test('меняет порядок ингредиентов в начинке', () => {
    let state = reducer(undefined, addIngredient(main));
    state = reducer(state, addIngredient(sauce));

    state = reducer(state, moveIngredient({ fromIndex: 0, toIndex: 1 }));

    expect(state.ingredients[0].name).toBe(sauce.name);
    expect(state.ingredients[1].name).toBe(main.name);
  });

  test('очищает конструктор', () => {
    let state = reducer(undefined, addIngredient(bun));
    state = reducer(state, addIngredient(main));

    state = reducer(state, clearConstructor());

    expect(state).toEqual({
      bun: null,
      ingredients: []
    });
  });
});
