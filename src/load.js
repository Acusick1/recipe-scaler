import { readFile } from 'node:fs/promises';
import { familyOf } from './units.js';

export function checkRecipe(recipe) {
  if (!recipe.title) throw new Error('Recipe has no title');
  if (!Number.isInteger(recipe.serves) || recipe.serves < 1) {
    throw new Error(`${recipe.title}: "serves" must be a positive whole number`);
  }
  if (!recipe.ingredients?.length) throw new Error(`${recipe.title}: no ingredients`);
  for (const ingredient of recipe.ingredients) {
    const { name, quantity, unit = '' } = ingredient;
    if (!name) throw new Error(`${recipe.title}: an ingredient has no name`);
    familyOf(unit);
    // a missing quantity is fine ("salt"), but a unit without one is a typo
    if (quantity === undefined && unit) {
      throw new Error(`${recipe.title}: ${name} has a unit but no quantity`);
    }
    if (quantity !== undefined && !(quantity > 0)) {
      throw new Error(`${recipe.title}: bad quantity for ${name}`);
    }
  }
  return recipe;
}

export async function loadRecipe(path) {
  return checkRecipe(JSON.parse(await readFile(path, 'utf8')));
}
