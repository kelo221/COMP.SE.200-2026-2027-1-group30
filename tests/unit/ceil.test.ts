import { describe, expect, test } from 'bun:test'
import ceil from '../../src/ceil.js'
import add from '../../src/add.js'

// Additional ceil tests: only partitions NOT already in the Part 1 pre-planned cases
// (JSDoc examples, zero, negative values etc. are in tests/planned/ceil.planned.test.ts).
// Oracle: JSDoc of src/ceil.js ("rounded up to precision") + two-decimal EUR rule (S1–S3).

describe('ceil — unit tests: precision handling', () => {
  test('value that is inexact in binary floating point (2.675) rounds to 2.68', () => {
    expect(ceil(2.675, 2)).toBe(2.68)
  })

  test('undefined precision behaves like the default 0', () => {
    expect(ceil(4.2, undefined)).toBe(5)
  })

  test('numeric-string precision is accepted', () => {
    expect(ceil(6.004, '2' as unknown as number)).toBe(6.01)
  })

  test('negative precision is clamped to -292 without throwing', () => {
    expect(ceil(5, -400)).toBe(1e292)
  })
})

describe('ceil — unit tests: invalid and non-finite inputs (negative tests)', () => {
  test('Infinity at default precision', () => {
    expect(ceil(Infinity)).toBe(Infinity)
  })

  test('Infinity at precision 2 stays Infinity', () => {
    expect(ceil(Infinity, 2)).toBe(Infinity)
  })

  test('-Infinity at precision 2 stays -Infinity', () => {
    expect(ceil(-Infinity, 2)).toBe(-Infinity)
  })

  test('non-integer precision is truncated to an integer (2.5 -> 2)', () => {
    // JSDoc: precision is "the precision to round up to" (decimal places), so 2.5 should not yield NaN.
    expect(ceil(6.004, 2.5)).toBe(6.01)
  })

  test('negative zero keeps its sign at precision 2', () => {
    expect(Object.is(ceil(-0, 2), -0)).toBeTrue()
  })

  test('non-numeric string number gives NaN', () => {
    expect(ceil('abc' as unknown as number, 2)).toBeNaN()
  })
})

describe('ceil — unit tests: integration with add for cart totals (S1)', () => {
  test('rounding a floating-point sum: 0.1 + 0.2 ceils to 0.31, not 0.30', () => {
    // Documents a usage risk, not a defect in ceil: add(0.1, 0.2) is 0.30000000000000004,
    // and rounding that UP correctly gives 0.31. A cart total must not be rounded with ceil
    // directly after float addition (see docs/bug-reports/README.md, observation O-1).
    expect(ceil(add(0.1, 0.2), 2)).toBe(0.31)
  })
})
