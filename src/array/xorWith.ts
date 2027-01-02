/**
 * Computes the symmetric difference between two arrays using a custom equality function.
 * The symmetric difference is the set of elements which are in either of the arrays,
 * but not in their intersection.
 *
 * @template T - Type of elements in the input arrays.
 *
 * @param arr1 - The first array.
 * @param arr2 - The second array.
 * @param areElementsEqual - The custom equality function to compare elements.
 * @returns An array containing the elements that are present in either `arr1` or `arr2` but not in both, based on the custom equality function.
 *
 * @example
 * // Custom equality function for objects with an 'id' property
 * const areObjectsEqual = (a, b) => a.id === b.id;
 * xorWith([{ id: 1 }, { id: 2 }], [{ id: 2 }, { id: 3 }], areObjectsEqual);
 * // Returns [{ id: 1 }, { id: 3 }]
 * @pure areElementsEqual
 * @requires arr1.length + arr2.length <= 4294967295
 * @ensures short: result.length <= arr1.length + arr2.length
 */
export function xorWith<T>(
  arr1: readonly T[],
  arr2: readonly T[],
  areElementsEqual: (item1: T, item2: T) => boolean
): T[] {
  const union: T[] = [];

  /**
   * @invariant 0 <= i && i <= arr1.length && union.length <= i
   */
  for (let i = 0; i < arr1.length; i++) {
    const item = arr1[i];

    if (union.every(v => !areElementsEqual(v, item))) {
      union.push(item);
    }
  }

  /**
   * @invariant 0 <= i && i <= arr2.length && union.length <= arr1.length + i
   */
  for (let i = 0; i < arr2.length; i++) {
    const item = arr2[i];

    if (union.every(v => !areElementsEqual(v, item))) {
      union.push(item);
    }
  }

  const intersection = arr1.filter(item => {
    return arr2.some(other => {
      return areElementsEqual(item, other);
    });
  });

  return union.filter(item => {
    return intersection.every(other => {
      return !areElementsEqual(item, other);
    });
  });
}
