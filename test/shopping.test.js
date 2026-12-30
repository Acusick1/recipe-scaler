import test from 'node:test';
import assert from 'node:assert/strict';
import { shoppingList } from '../src/shopping.js';

test('adds the same ingredient across recipes and units', () => {
  const list = shoppingList([
    { ingredients: [{ name: 'butter', quantity: 800, unit: 'g' }, { name: 'salt' }] },
    { ingredients: [{ name: 'Butter', quantity: 0.4, unit: 'kg' }, { name: 'salt' }] },
  ]);
  assert.deepEqual(list, [{ name: 'butter', quantity: 1.2, unit: 'kg' }, { name: 'salt' }]);
});
