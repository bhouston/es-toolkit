const IS_UNSIGNED_INTEGER = /^(?:0|[1-9]\d*)$/;

/**
 * @ensures numeric: implies(typeof value === 'number', result === (Number.isInteger(value) && value >= 0 && value < length))
 * @ensures symbolic: implies(typeof value === 'symbol', !result)
 * @ensures canonical: implies(typeof value === 'string' && result, value.length > 0 && (value === '0' || !value.startsWith('0')))
 */
export function isIndex(value: PropertyKey, length = Number.MAX_SAFE_INTEGER): boolean {
  switch (typeof value) {
    case 'number': {
      return Number.isInteger(value) && value >= 0 && value < length;
    }
    case 'symbol': {
      return false;
    }
    case 'string': {
      return IS_UNSIGNED_INTEGER.test(value);
    }
  }
}
