/**
 * Converts the first character of string to upper case.
 *
 * @param str - The string that is to be changed
 * @returns The converted string.
 *
 * @example
 * const convertedStr1 = upperFirst('fred') // returns 'Fred'
 * const convertedStr2 = upperFirst('Fred') // returns 'Fred'
 * const convertedStr3 = upperFirst('FRED') // returns 'FRED'
 * @ensures rest: result.endsWith(str.substring(1))
 * @ensures empty: implies(str === '', result === '')
 * @ensures first: implies(str.length > 0, result === str.substring(0, 1).toUpperCase() + str.substring(1))
 */
export function upperFirst(str: string): string {
  return str.substring(0, 1).toUpperCase() + str.substring(1);
}
