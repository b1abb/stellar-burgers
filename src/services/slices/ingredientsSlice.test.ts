import reducer, { fetchIngredients } from './ingredientsSlice';
import { bun, main } from '../../test/ingredients';

describe('ingredients reducer', () => {
  test('ставит isLoading в true при начале запроса', () => {
    const state = reducer(undefined, fetchIngredients.pending('request-id'));

    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  test('записывает ингредиенты при успешном запросе', () => {
    const ingredients = [bun, main];
    const state = reducer(
      undefined,
      fetchIngredients.fulfilled(ingredients, 'request-id')
    );

    expect(state.ingredients).toEqual(ingredients);
    expect(state.isLoading).toBe(false);
  });

  test('записывает ошибку при неудачном запросе', () => {
    const state = reducer(
      undefined,
      fetchIngredients.rejected(new Error('Ошибка сервера'), 'request-id')
    );

    expect(state.error).toBe('Ошибка сервера');
    expect(state.isLoading).toBe(false);
  });
});
