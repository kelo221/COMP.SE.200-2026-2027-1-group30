import { describe, expect, test } from 'bun:test'
import add from '../../src/add.js'

// Oracle: JSDoc of src/add.js ("Adds two numbers", @returns {number}) + S1 cart-total rules.

describe('add — unit tests: JSDoc example and number partitions (EP)', () => {
  test('add(6, 4) => 10', () => {
    expect(add(6, 4)).toBe(10)
  })

  test('two decimal prices', () => {
    expect(add(2.49, 3.2)).toBeCloseTo(5.69, 10)
  })

  test('negative operand (refund / discount line)', () => {
    expect(add(10, -2.5)).toBe(7.5)
  })

  test('zero is the identity element', () => {
    expect(add(0, 4.5)).toBe(4.5)
  })

  test('floating-point sum 0.1 + 0.2 is within rounding error of 0.3', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3, 10)
  })
})

describe('add — unit tests: boundaries (BVA)', () => {
  test('MAX_SAFE_INTEGER boundary', () => {
    expect(add(Number.MAX_SAFE_INTEGER - 1, 1)).toBe(Number.MAX_SAFE_INTEGER)
  })

  test('Infinity + -Infinity is NaN', () => {
    expect(add(Infinity, -Infinity)).toBeNaN()
  })

  test('NaN operand gives NaN', () => {
    expect(add(NaN, 1)).toBeNaN()
  })
})

describe('add — unit tests: missing arguments (default value branches)', () => {
  test('no arguments returns the default 0', () => {
    expect((add as () => number)()).toBe(0)
  })

  test('missing addend returns the augend', () => {
    expect(add(6, undefined as unknown as number)).toBe(6)
  })

  test('missing augend returns the addend', () => {
    expect(add(undefined as unknown as number, 4)).toBe(4)
  })

  test('null is treated as 0', () => {
    expect(add(null as unknown as number, 5)).toBe(5)
  })
})

describe('add — unit tests: string inputs from forms (S1/S2 negative tests)', () => {
  test('two numeric strings are added as numbers', () => {
    // JSDoc: @returns {number}. A price typed into a form must not be concatenated ("6" + "4" = "64").
    expect(add('6' as unknown as number, '4' as unknown as number)).toBe(10)
  })

  test('number + numeric string is added as numbers', () => {
    expect(add(6, '4' as unknown as number)).toBe(10)
  })
})
