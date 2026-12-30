import test from 'node:test';
import assert from 'node:assert/strict';
import { formatIngredient } from '../src/format.js';
import { checkRecipe } from '../src/load.js';

test('formats amount, unit and name', () => {
  assert.equal(formatIngredient({ name: 'milk', quantity: 0.1 + 0.2, unit: 'l' }), '0.3 l milk');
});

test('unit-less items have no extra space', () => {
  assert.equal(formatIngredient({ name: 'eggs', quantity: 3, unit: '' }), '3 eggs');
});

test('rejects cups', () => {
  const recipe = { title: 'x', serves: 1, ingredients: [{ name: 'rice', quantity: 1, unit: 'cup' }] };
  assert.throws(() => checkRecipe(recipe), /not supported/);
});

test('rejects a unit with no quantity', () => {
  const recipe = { title: 'x', serves: 1, ingredients: [{ name: 'rice', unit: 'g' }] };
  assert.throws(() => checkRecipe(recipe), /no quantity/);
});
