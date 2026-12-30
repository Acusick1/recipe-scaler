import { familyOf, toBase, fromBase } from './units.js';

export function scaleIngredient(ingredient, factor) {
  const { name, quantity, unit = '' } = ingredient;
  // "to taste" and the like have no quantity and stay as they are
  if (quantity === undefined) return { ...ingredient };
  if (!(quantity > 0)) throw new Error(`Bad quantity for ${name}`);

  const scaled = fromBase(toBase(quantity, unit) * factor, familyOf(unit));
  return { ...ingredient, name, quantity: scaled.quantity, unit: scaled.unit };
}

export function scaleRecipe(recipe, portions) {
  if (!Number.isInteger(portions) || portions < 1) {
    throw new Error('Portions must be a whole number, 1 or more');
  }
  const factor = portions / recipe.serves;
  return {
    ...recipe,
    serves: portions,
    ingredients: recipe.ingredients.map((i) => scaleIngredient(i, factor)),
  };
}
