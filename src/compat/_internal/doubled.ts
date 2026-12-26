/**
 * @ensures implies(Number.isFinite(n), result === n + n)
 * @ensures implies(Number.isNaN(n), Number.isNaN(result))
 */
export function doubled(n: number) {
  return n * 2;
}
