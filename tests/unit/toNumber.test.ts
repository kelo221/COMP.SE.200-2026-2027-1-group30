import { describe, expect, test } from 'bun:test'
import toNumber from '../../src/toNumber.js'

// Oracle: JSDoc of src/toNumber.js + S1/S2 rules (prices and quantities typed into forms).

describe('toNumber — unit tests: JSDoc examples', () => {
  test('number input is returned as is', () => {
    expect(toNumber(3.2)).toBe(3.2)
  })

  test('Number.MIN_VALUE is preserved', () => {
    expect(toNumber(Number.MIN_VALUE)).toBe(5e-324)
  })

  test('Infinity is preserved', () => {
    expect(toNumber(Infinity)).toBe(Infinity)
  })

  test('numeric string is converted', () => {
    expect(toNumber('3.2')).toBe(3.2)
  })
})

describe('toNumber — unit tests: number inputs (EP)', () => {
  test('negative zero keeps its sign', () => {
    expect(Object.is(toNumber(-0), -0)).toBeTrue()
  })

  test('NaN stays NaN', () => {
    expect(toNumber(NaN)).toBeNaN()
  })
})

describe('toNumber — unit tests: form strings for price and quantity (S1/S2)', () => {
  test('two-decimal price string', () => {
    expect(toNumber('2.49')).toBe(2.49)
  })

  test('leading and trailing whitespace is trimmed', () => {
    expect(toNumber('  12.50 \n')).toBe(12.5)
  })

  test('empty and whitespace-only strings become 0', () => {
    expect(toNumber('')).toBe(0)
    expect(toNumber('   ')).toBe(0)
  })

  test('non-numeric text becomes NaN', () => {
    expect(toNumber('abc')).toBeNaN()
    expect(toNumber('12abc')).toBeNaN()
  })

  test('decimal comma (Finnish notation) and currency sign are not accepted and become NaN', () => {
    expect(toNumber('4,99')).toBeNaN()
    expect(toNumber('4.99 €')).toBeNaN()
  })
})

describe('toNumber — unit tests: binary, octal and hex strings (branch coverage)', () => {
  test('binary string', () => {
    expect(toNumber('0b101')).toBe(5)
  })

  test('octal string', () => {
    expect(toNumber('0o17')).toBe(15)
  })

  test('unsigned hex string', () => {
    expect(toNumber('0x1A')).toBe(26)
  })

  test('signed hex string is "bad hex" and becomes NaN', () => {
    expect(toNumber('-0x1A')).toBeNaN()
    expect(toNumber('+0x1A')).toBeNaN()
  })
})

describe('toNumber — unit tests: non-string, non-number values (negative tests)', () => {
  test('null becomes 0', () => {
    expect(toNumber(null)).toBe(0)
  })

  test('undefined becomes NaN', () => {
    expect(toNumber(undefined)).toBeNaN()
  })

  test('booleans become 1 and 0', () => {
    expect(toNumber(true)).toBe(1)
    expect(toNumber(false)).toBe(0)
  })

  test('symbol primitive and boxed symbol become NaN', () => {
    expect(toNumber(Symbol('x'))).toBeNaN()
    expect(toNumber(Object(Symbol('x')))).toBeNaN()
  })

  test('object with numeric valueOf', () => {
    expect(toNumber({ valueOf: () => 42 })).toBe(42)
  })

  test('object whose valueOf returns -0 keeps the sign (value === 0 branch)', () => {
    // Added after the manual branch audit (docs/coverage-audit.md, toNumber B7).
    expect(Object.is(toNumber({ valueOf: () => -0 }), -0)).toBeTrue()
  })

  test('arrays are converted through their string form', () => {
    expect(toNumber([])).toBe(0)
    expect(toNumber([5])).toBe(5)
    expect(toNumber([1, 2])).toBeNaN()
  })

  test('plain object becomes NaN', () => {
    expect(toNumber({})).toBeNaN()
  })

  test('object without a prototype does not throw', () => {
    // JSDoc: "@returns {number}" for any value (*). Expected NaN, never an exception.
    // Node's querystring.parse() returns such objects.
    expect(() => toNumber(Object.create(null))).not.toThrow()
  })
})
