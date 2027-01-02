/**
 * Returns a new array containing the first `count` elements from the input array `arr`.
 * If `count` is greater than the length of `arr`, the entire array is returned.
 *
 * @template T - Type of elements in the input array.
 *
 * @param arr - The array to take elements from.
 * @param count - The number of elements to take.
 * @returns A new array containing the first `count` elements from `arr`.
 *
 * @example
 * // Returns [1, 2, 3]
 * take([1, 2, 3, 4, 5], 3);
 *
 * @example
 * // Returns ['a', 'b']
 * take(['a', 'b', 'c'], 2);
 *
 * @example
 * // Returns [1, 2, 3]
 * take([1, 2, 3], 5);
 * @requires Number.isSafeInteger(count)
 * @ensures short: result.length <= arr.length
 * @ensures len: implies(0 <= count && count <= arr.length, result.length === count)
 * @ensures first: implies(result.length > 0, Object.is(result[0], arr[0]))
 */
export function take<T>(arr: readonly T[], count: number): T[] {
  return arr.slice(0, count);
}
