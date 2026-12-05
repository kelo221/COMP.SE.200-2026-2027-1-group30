/*
* AI-GENERATED TEST SUITE
* Produced by TUNI M365 Copilot
*/

import { describe, expect, test } from 'bun:test'
import ceil from '../../src/ceil'; // MANUAL FIX: Fix path to source

describe('ceil – AI generated suite (M365 Copilot, context-rich)', () => {
  //
  // JSDoc examples (expected-value tests)
  //
  test('matches documented examples', () => {
    expect(ceil(4.006)).toBe(5)
    expect(ceil(6.004, 2)).toBe(6.01)
    expect(ceil(6040, -2)).toBe(6100)
  })

  //
  // EP: default precision (precision omitted)
  //
  test('rounds up to an integer when precision is omitted', () => {
    expect(ceil(4.0001)).toBe(5)
    expect(ceil(4)).toBe(4)
    expect(ceil(-4)).toBe(-4)
    expect(ceil(-4.2)).toBe(-4)
  })

  //
  // BVA: values around integer boundaries
  //
  test('handles values around integer boundaries', () => {
    expect(ceil(0)).toBe(0)
    expect(ceil(Number.EPSILON)).toBe(1)
    expect(ceil(-Number.EPSILON)).toBe(0)

    expect(ceil(4.999999999999)).toBe(5)
    expect(ceil(5.000000000001)).toBe(6)
  })

  //
  // EP: positive precision
  //
  test('rounds up with positive precision', () => {
    expect(ceil(1.234, 2)).toBe(1.24)
    expect(ceil(1.231, 2)).toBe(1.24)
    expect(ceil(1.2, 1)).toBe(1.2)
    expect(ceil(-1.234, 2)).toBe(-1.23)
  })

  //
  // BVA: values on and around precision boundaries
  //
  test('handles precision boundary values', () => {
    expect(ceil(1.23, 2)).toBe(1.23)
    expect(ceil(1.2300001, 2)).toBe(1.24)

    expect(ceil(9.99, 1)).toBe(10)
    expect(ceil(9.9, 1)).toBe(9.9)
  })

  //
  // EP: negative precision
  //
  test('rounds up with negative precision', () => {
    expect(ceil(1234, -1)).toBe(1240)
    expect(ceil(1234, -2)).toBe(1300)
    expect(ceil(1200, -2)).toBe(1200)

    expect(ceil(-1234, -2)).toBe(-1200)
  })

  //
  // BVA: crossing powers of ten
  //
  test('handles negative precision boundaries', () => {
    expect(ceil(1001, -3)).toBe(2000)
    expect(ceil(1000, -3)).toBe(1000)

    expect(ceil(9999, -3)).toBe(10000)
  })

  //
  // Special numeric values
  //
  test('handles special number values', () => {
    expect(ceil(Infinity)).toBe(Infinity)
    expect(ceil(-Infinity)).toBe(-Infinity)
    expect(Number.isNaN(ceil(NaN))).toBe(true)
  })

  //
  // Invalid inputs / runtime robustness
  // (casted because TS normally prevents these calls)
  //
  test('returns NaN for non-numeric number inputs', () => {
    expect(Number.isNaN(ceil(undefined as unknown as number))).toBe(true)
    expect(Number.isNaN(ceil('abc' as unknown as number))).toBe(true)
    expect(Number.isNaN(ceil({} as unknown as number))).toBe(true)
  })

  test('handles invalid precision inputs consistently', () => {
    expect(Number.isNaN(ceil(123.45, 'abc' as unknown as number))).toBe(true)

    // Common Lodash-style createRound implementations coerce null/undefined
    // precision to 0. These assertions verify that behavior.
    expect(ceil(4.2, undefined as unknown as number)).toBe(5)
    expect(ceil(4.2, null as unknown as number)).toBe(5)
  })

  //
  // Floating-point regression cases frequently seen in e-commerce calculations
  //
  test('handles floating-point currency-like values', () => {
    expect(ceil(19.001, 2)).toBe(19.01)
    expect(ceil(19.99, 2)).toBe(19.99)

    expect(ceil(99.0000001, 2)).toBe(99.01)
    expect(ceil(0.0001, 2)).toBe(0.01)
  })
})