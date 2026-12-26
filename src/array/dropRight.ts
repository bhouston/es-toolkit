/**
 * Removes a specified number of elements from the end of an array and returns the rest.
 *
 * This function takes an array and a number, and returns a new array with the specified number
 * of elements removed from the end.
 *
 * @template T - The type of elements in the array.
 * @param arr - The array from which to drop elements.
 * @param itemsCount - The number of elements to drop from the end of the array.
 * @returns A new array with the specified number of elements removed from the end.
 *
 * @example
 * const array = [1, 2, 3, 4, 5];
 * const result = dropRight(array, 2);
 * // result will be [1, 2, 3] since the last two elements are dropped.
 * @requires Number.isInteger(itemsCount) && -4294967295 <= itemsCount && itemsCount <= 4294967295
 * @ensures short: result.length <= arr.length
 * @ensures all: implies(itemsCount <= 0, result.length === arr.length)
 * @ensures one: implies(itemsCount === 1 && arr.length > 0, result.length === arr.length - 1)
 */
export function dropRight<T>(arr: readonly T[], itemsCount: number): T[] {
  itemsCount = Math.min(-itemsCount, 0);

  if (itemsCount === 0) {
    return arr.slice();
  }

  return arr.slice(0, itemsCount);
}
