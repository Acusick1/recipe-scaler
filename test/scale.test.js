import test from 'node:test';
import assert from 'node:assert/strict';
import { scaleIngredient, scaleRecipe } from '../src/scale.js';

test('doubling moves up to the bigger unit', () => {
  const result = scaleIngredient({ name: 'flour', quantity: 750, unit: 'g' }, 2);
  assert.deepEqual([result.quantity, result.unit], [1.5, 'kg']);
});

test('scaling down moves to the smaller unit', () => {
  const result = scaleIngredient({ name: 'stock', quantity: 1, unit: 'l' }, 0.5);
  assert.deepEqual([result.quantity, result.unit], [500, 'ml']);
});

test('leaves unmeasured ingredients alone', () => {
  assert.deepEqual(scaleIngredient({ name: 'salt' }, 3), { name: 'salt' });
});

test('works out the factor from portions', () => {
  const recipe = { title: 'x', serves: 4, ingredients: [{ name: 'eggs', quantity: 2 }] };
  assert.equal(scaleRecipe(recipe, 10).ingredients[0].quantity, 5);
});

test('refuses half a portion', () => {
  assert.throws(() => scaleRecipe({ serves: 4, ingredients: [] }, 1.5), /whole number/);
});
