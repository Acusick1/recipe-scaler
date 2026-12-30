import { familyOf, toBase, fromBase } from './units.js';

/**
 * Add up the ingredients across several (already scaled) recipes. The same name
 * in different kinds of unit (200 g onions, 2 onions) stays on separate lines.
 */
export function shoppingList(recipes) {
  const totals = new Map();
  const unmeasured = new Set();

  for (const recipe of recipes) {
    for (const { name, quantity, unit = '' } of recipe.ingredients) {
      if (quantity === undefined) {
        unmeasured.add(name);
        continue;
      }
      const family = familyOf(unit);
      const key = `${name.toLowerCase()}|${family}`;
      const entry = totals.get(key) ?? { name, family, amount: 0 };
      entry.amount += toBase(quantity, unit);
      totals.set(key, entry);
    }
  }

  const measured = [...totals.values()].map(({ name, family, amount }) => ({
    name,
    ...fromBase(amount, family),
  }));
  const rest = [...unmeasured].map((name) => ({ name }));
  return [...measured, ...rest].sort((a, b) => a.name.localeCompare(b.name));
}
