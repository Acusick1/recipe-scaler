import { loadRecipe } from './load.js';
import { scaleRecipe } from './scale.js';
import { formatIngredient, formatRecipe } from './format.js';
import { shoppingList } from './shopping.js';

const USAGE = `usage:
  node src/cli.js <recipe.json> <portions>
  node src/cli.js shop <portions> <recipe.json>...`;

const scaled = async (path, portions) => scaleRecipe(await loadRecipe(path), Number(portions));

async function main([first, ...rest]) {
  if (first === 'shop') {
    const [portions, ...paths] = rest;
    if (paths.length === 0) throw new Error(USAGE);
    const recipes = await Promise.all(paths.map((p) => scaled(p, portions)));
    return shoppingList(recipes).map(formatIngredient).join('\n');
  }
  if (!first || !rest[0]) throw new Error(USAGE);
  return formatRecipe(await scaled(first, rest[0]));
}

try {
  console.log(await main(process.argv.slice(2)));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
