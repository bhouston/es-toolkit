import { isSymbol } from '../predicate/isSymbol.ts';

/**
 * Converts `value` to a number.
 *
 * Unlike `Number()`, this function returns `NaN` for symbols.
 *
 * @param value - The value to convert.
 * @returns Returns the number.
 *
 * @example
 * toNumber(3.2); // => 3.2
 * toNumber(Number.MIN_VALUE); // => 5e-324
 * toNumber(Infinity); // => Infinity
 * toNumber('3.2'); // => 3.2
 * toNumber(Symbol.iterator); // => NaN
 * toNumber(NaN); // => NaN
 */
/**
 * @requires value === null || (typeof value !== 'object' && typeof value !== 'function')
 * @ensures implies(typeof value === 'number', Object.is(result, value))
 * @ensures implies(typeof value === 'symbol' || value === undefined, Number.isNaN(result))
 * @ensures implies(value === null || value === false, result === 0)
 * @ensures implies(value === true, result === 1)
 */
export function toNumber(value: any): number {
  if (isSymbol(value)) {
    return NaN;
  }

  return Number(value);
}
