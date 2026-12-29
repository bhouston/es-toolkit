// Weight used to push `NaN`, `null` and `undefined` after other values when sorting,
// in the order `NaN` < `null` < `undefined`.
/**
 * @ensures result >= 0 && result <= 3
 * @ensures implies(Number.isNaN(value), result === 1)
 * @ensures implies(value === null, result === 2)
 * @ensures implies(value === undefined, result === 3)
 */
function nullishRank(value: any): number {
  if (Number.isNaN(value)) {
    return 1;
  }
  if (value === null) {
    return 2;
  }
  if (value === undefined) {
    return 3;
  }
  return 0;
}

function compareAscending(a: any, b: any): 0 | -1 | 1 {
  const aRank = nullishRank(a);
  const bRank = nullishRank(b);

  // Compare by rank first: regular value (0) < NaN (1) < null (2) < undefined (3).
  if (aRank < bRank) {
    return -1;
  }
  if (aRank > bRank) {
    return 1;
  }
  if (aRank !== 0) {
    return 0; // Both are the same kind of special value.
  }

  // Both are regular values.
  if (a < b) {
    return -1;
  }
  if (a > b) {
    return 1;
  }
  return 0;
}

export function compareValues(a: any, b: any, order: 'asc' | 'desc'): 0 | -1 | 1 {
  // Descending order is the ascending comparison with the operands swapped.
  return order === 'asc' ? compareAscending(a, b) : compareAscending(b, a);
}
