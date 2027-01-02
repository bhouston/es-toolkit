/**
 * Calculates the average of an array of numbers when applying
 * the `getValue` function to each element.
 *
 * If the array is empty, this function returns `NaN`.
 *
 * @template T - The type of elements in the array.
 * @param items An array to calculate the average.
 * @param getValue A function that selects a numeric value from each element.
 * @returns The average of all the numbers as determined by the `getValue` function.
 *
 * @example
 * meanBy([{ a: 1 }, { a: 2 }, { a: 3 }], x => x.a); // Returns: 2
 * meanBy([], x => x.a); // Returns: NaN
 * @pure getValue
 * @ensures empty: implies(items.length === 0, Number.isNaN(result))
 */
export function meanBy<T>(items: readonly T[], getValue: (element: T) => number): number {
  let sum = 0;

  /**
   * @invariant 0 <= i && i <= items.length
   * @invariant implies(items.length === 0, sum === 0)
   */
  for (let i = 0; i < items.length; i++) {
    sum += getValue(items[i]);
  }

  return sum / items.length;
}
