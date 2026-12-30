// Each family lists units smallest first, with their size in the base unit.
export const FAMILIES = {
  mass: [['g', 1], ['kg', 1000]],
  volume: [['ml', 1], ['l', 1000]],
  spoon: [['tsp', 1], ['tbsp', 3]],
  count: [['', 1]],
};

export function familyOf(unit) {
  const found = Object.entries(FAMILIES).find(([, units]) => units.some(([u]) => u === unit));
  if (!found) throw new Error(`Unit not supported: ${unit}`);
  return found[0];
}

export function toBase(quantity, unit) {
  const [, size] = FAMILIES[familyOf(unit)].find(([u]) => u === unit);
  return quantity * size;
}

/** Express a base amount in the largest unit that gives at least 1. */
export function fromBase(amount, family) {
  const units = FAMILIES[family];
  const [unit, size] = [...units].reverse().find(([, s]) => amount >= s) ?? units[0];
  return { quantity: amount / size, unit };
}
