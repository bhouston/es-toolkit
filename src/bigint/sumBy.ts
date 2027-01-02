/**
 * Calculates the sum of an array by mapping each element to a bigint.
 *
 * This function takes an array and a function that maps each element to a bigint,
 * and returns the sum of the mapped values. An empty array returns `0n`.
 *
 * @template T - The type of elements in the array.
 * @param items - An array of elements to be summed.
 * @param getValue - A function that maps an element to the bigint to add.
 * @returns The sum of the mapped bigints. Returns `0n` for an empty array.
 *
 * @example
 * const items = [{ balance: 10n }, { balance: 20n }, { balance: 30n }];
 * const result = sumBy(items, item => item.balance);
 * // result will be 60n
 * @pure getValue
 * @ensures empty: implies(items.length === 0, result === 0n)
 * @ensures one: implies(items.length === 1, result === getValue(items[0], 0))
 */
export function sumBy<T>(items: readonly T[], getValue: (element: T, index: number) => bigint): bigint {
  let result = 0n;

  /**
   * @invariant 0 <= i && i <= items.length
   * @invariant implies(i === 0, result === 0n)
   * @invariant implies(i === 1, result === getValue(items[0], 0))
   */
  for (let i = 0; i < items.length; i++) {
    result += getValue(items[i], i);
  }

  return result;
}
