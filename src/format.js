export function formatQuantity(quantity) {
  // Just trim floating point noise.
  return String(Number(quantity.toFixed(3)));
}

export function formatIngredient({ name, quantity, unit, note }) {
  const amount = quantity === undefined ? '' : `${formatQuantity(quantity)}${unit ? ` ${unit}` : ''} `;
  return `${amount}${name}${note ? ` (${note})` : ''}`;
}

export function formatRecipe(recipe) {
  return [
    `${recipe.title} (serves ${recipe.serves})`,
    '',
    ...recipe.ingredients.map((i) => `- ${formatIngredient(i)}`),
  ].join('\n');
}
