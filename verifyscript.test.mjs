// Run with node --import tsx verifyscript.test.mjs from this directory on Node 26.
import { findCounterexample } from '@verifyscript/core';
import { deepStrictEqual } from 'node:assert/strict';

const test = process.env.VITEST ? (await import('vitest')).test : (_, run) => run();

function check(name, generate, property) {
  test(name, () => {
    const failure = findCounterexample(generate, property, { numRuns: 5000 });
    deepStrictEqual(failure, undefined);
  });
}

import { gt } from './src/compat/util/gt.ts';
import { gte } from './src/compat/util/gte.ts';
import { lt } from './src/compat/util/lt.ts';
import { lte } from './src/compat/util/lte.ts';
import { inRange } from './src/compat/math/inRange.ts';

const number = i => [i(-99, 99) / 10, NaN, Infinity, -Infinity, -0][i(0, 4)];
check('primitive comparisons', i => {
  const a = number(i), b = number(i);
  return [[a, b], [String(a), String(b)], [a, Symbol()], [Symbol(), b]][i(0, 3)];
}, ([a, b]) => {
  if (typeof a === 'symbol' || typeof b === 'symbol') return [gt, gte, lt, lte].every(fn => !fn(a, b));
  return gt(a, b) === (a > b) && gte(a, b) === (a >= b) && lt(a, b) === (a < b) && lte(a, b) === (a <= b);
});
check('half-open ranges', i => [number(i), i(-100, 100), i(0, 1) ? undefined : i(-100, 100)], ([value, a, b]) =>
  inRange(value, a, b) === (value >= Math.min(a, b ?? 0) && value < Math.max(a, b ?? 0)));

import { toNumber } from './src/compat/util/toNumber.ts';
import { toInteger } from './src/compat/util/toInteger.ts';
import { toFinite } from './src/compat/util/toFinite.ts';

check('numeric conversions', i => [number(i), false, true, null, undefined, Symbol(), 'foo', '123'][i(0, 7)], value => {
  const converted = toNumber(value);
  const finite = toFinite(value);
  const integer = toInteger(value);
  return Number.isFinite(finite) && Number.isInteger(integer) &&
    (!Number.isFinite(value) || Object.is(finite, value)) &&
    (!Number.isInteger(value) || Object.is(integer, value)) &&
    (typeof value !== 'number' || Object.is(converted, value)) &&
    ((typeof value !== 'symbol' && value !== undefined) || Number.isNaN(converted)) &&
    ((value !== null && value !== false) || converted === 0) && (value !== true || converted === 1);
});
