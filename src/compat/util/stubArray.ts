/**
 * Returns a new empty array.
 *
 * @returns A new empty array.
 * @example
 * stubArray() // Returns []
 */
export function stubArray(): any[];

/** @ensures result.length === 0 */
export function stubArray(): any[] {
  return [];
}
