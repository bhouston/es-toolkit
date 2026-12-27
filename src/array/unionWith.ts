/**
 * Creates an array of unique values from two given arrays based on a custom equality function.
 *
 * This function takes two arrays and a custom equality function, merges the arrays, and returns
 * a new array containing only the unique values as determined by the custom equality function.
 *
 * @template T - The type of elements in the array.
 * @param arr1 - The first array to merge and filter for unique values.
 * @param arr2 - The second array to merge and filter for unique values.
 * @param areItemsEqual - A custom function to determine if two elements are equal.
 * It takes two arguments and returns `true` if the elements are considered equal, and `false` otherwise.
 * @returns A new array of unique values based on the custom equality function.
 *
 * @example
 * const array1 = [{ id: 1 }, { id: 2 }];
 * const array2 = [{ id: 2 }, { id: 3 }];
 * const areItemsEqual = (a, b) => a.id === b.id;
 * const result = unionWith(array1, array2, areItemsEqual);
 * // result will be [{ id: 1 }, { id: 2 }, { id: 3 }] since { id: 2 } is considered equal in both arrays
 * @pure areItemsEqual
 * @requires arr1.length + arr2.length <= 4294967295
 * @ensures short: result.length <= arr1.length + arr2.length
 * @ensures some: implies(arr1.length + arr2.length > 0, result.length > 0)
 */
export function unionWith<T>(
  arr1: readonly T[],
  arr2: readonly T[],
  areItemsEqual: (item1: T, item2: T) => boolean
): T[] {
  const result: T[] = [];

  /**
   * @invariant 0 <= i && i <= arr1.length && result.length <= i
   * @invariant implies(i > 0, result.length > 0)
   */
  for (let i = 0; i < arr1.length; i++) {
    const item = arr1[i];

    if (result.every(v => !areItemsEqual(v, item))) {
      result.push(item);
    }
  }

  /**
   * @invariant 0 <= i && i <= arr2.length && result.length <= arr1.length + i
   * @invariant implies(arr1.length + i > 0, result.length > 0)
   */
  for (let i = 0; i < arr2.length; i++) {
    const item = arr2[i];

    if (result.every(v => !areItemsEqual(v, item))) {
      result.push(item);
    }
  }

  return result;
}
