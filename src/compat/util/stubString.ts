/**
 * Returns an empty string.
 *
 * @returns An empty string.
 * @example
 * stubString() // Returns ''
 */
export function stubString(): string;

/**
 * @ensures result === ''
 */
export function stubString(): string {
  return '';
}
