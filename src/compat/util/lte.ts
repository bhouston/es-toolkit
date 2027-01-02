import { toNumber } from './toNumber.ts';

/**
 * Checks if value is less than or equal to other.
 *
 * @param value The value to compare.
 * @param other The other value to compare.
 * @returns Returns `true` if value is less than or equal to other, else `false`.
 *
 * @example
 * lte(1, 3); // => true
 * lte(3, 3); // => true
 * lte(3, 1); // => false
 */
/**
 * @requires value === null || (typeof value !== 'object' && typeof value !== 'function')
 * @requires other === null || (typeof other !== 'object' && typeof other !== 'function')
 * @ensures implies(typeof value === 'number' && typeof other === 'number', result === (value <= other))
 * @ensures implies(typeof value === 'string' && typeof other === 'string', result === (value <= other))
 * @ensures implies(typeof value === 'symbol' || typeof other === 'symbol', !result)
 */
export function lte(value: any, other: any): boolean {
  if (typeof value === 'string' && typeof other === 'string') {
    return value <= other;
  }

  return toNumber(value) <= toNumber(other);
}
