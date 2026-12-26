/**
 * Removes a specified number of elements from the beginning of an array and returns the rest.
 *
 * This function takes an array and a number, and returns a new array with the specified number
 * of elements removed from the start.
 *
 * @template T - The type of elements in the array.
 * @param arr - The array from which to drop elements.
 * @param itemsCount - The number of elements to drop from the beginning of the array.
 * @returns A new array with the specified number of elements removed from the start.
 *
 * @example
 * const array = [1, 2, 3, 4, 5];
 * const result = drop(array, 2);
 * // result will be [3, 4, 5] since the first two elements are dropped.
 * @requires Number.isInteger(itemsCount) && -4294967295 <= itemsCount && itemsCount <= 4294967295
 * @ensures short: result.length <= arr.length
 * @ensures all: implies(itemsCount <= 0, result.length === arr.length)
 * @ensures one: implies(itemsCount === 1 && arr.length > 0, result.length === arr.length - 1)
 */
export function drop<T>(arr: readonly T[], itemsCount: number): T[] {
  itemsCount = Math.max(itemsCount, 0);

  return arr.slice(itemsCount);
}
