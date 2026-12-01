// AI-GENERATED TEST SUITE — produced by ZCode (model id 5f3d9e58-39df-4596-83ce-771903945db3/claude-opus-5-5)
// on 29.11.2026 from the prompt recorded in docs/ai-test-generation.md (prompt P1, function: ceil).
// Committed without manual edits to assertions. See docs/ai-test-generation.md for the review notes.
import { describe, expect, test } from 'bun:test'
import ceil from '../../src/ceil.js'

describe('ceil — AI-generated suite (ZCode)', () => {
  describe('documented examples', () => {
    test('rounds 4.006 up to 5 with default precision', () => {
      expect(ceil(4.006)).toBe(5)
    })

    test('rounds 6.004 up to 6.01 with precision 2', () => {
      expect(ceil(6.004, 2)).toBe(6.01)
    })

    test('rounds 6040 up to 6100 with precision -2', () => {
      expect(ceil(6040, -2)).toBe(6100)
    })
  })

  describe('default precision (0)', () => {
    test.each([
      [1.1, 2],
      [1.9, 2],
      [2, 2],
      [0.0001, 1],
      [-1.1, -1],
      [-1.9, -1],
    ])('ceil(%p) === %p', (input, expected) => {
      expect(ceil(input)).toBe(expected)
    })

    test('integer input is returned unchanged', () => {
      expect(ceil(42)).toBe(42)
    })
  })

  describe('positive precision (prices with cents)', () => {
    test.each([
      [1.231, 2, 1.24],
      [1.239, 2, 1.24],
      [1.2, 2, 1.2],
      [9.999, 2, 10],
      [0.001, 2, 0.01],
      [4.0001, 3, 4.001],
      [3.14159, 4, 3.1416],
      [1.01, 1, 1.1],
    ])('ceil(%p, %p) === %p', (input, precision, expected) => {
      expect(ceil(input, precision)).toBe(expected)
    })

    test('does not introduce floating point artefacts (1.1, 2)', () => {
      expect(ceil(1.1, 2)).toBe(1.1)
    })

    test('handles a typical cart subtotal', () => {
      expect(ceil(19.994, 2)).toBe(20)
    })

    test('handles values that are not exactly representable in binary (2.675)', () => {
      expect(ceil(2.675, 2)).toBe(2.68)
    })
  })

  describe('negative precision', () => {
    test.each([
      [6040, -1, 6040],
      [6041, -1, 6050],
      [6001, -3, 7000],
      [1, -2, 100],
    ])('ceil(%p, %p) === %p', (input, precision, expected) => {
      expect(ceil(input, precision)).toBe(expected)
    })
  })

  describe('negative numbers', () => {
    test('rounds toward positive infinity', () => {
      expect(ceil(-4.006, 2)).toBe(-4)
    })

    test('-1.239 with precision 2 becomes -1.23', () => {
      expect(ceil(-1.239, 2)).toBe(-1.23)
    })

    test('-6040 with precision -2 becomes -6000', () => {
      expect(ceil(-6040, -2)).toBe(-6000)
    })
  })

  describe('zero and signed zero', () => {
    test('0 stays 0', () => {
      expect(ceil(0)).toBe(0)
      expect(ceil(0, 2)).toBe(0)
    })

    test('-0.5 rounds to -0', () => {
      expect(Object.is(ceil(-0.5), -0)).toBe(true)
    })
  })

  describe('special numeric values', () => {
    test('NaN returns NaN', () => {
      expect(ceil(NaN)).toBeNaN()
      expect(ceil(NaN, 2)).toBeNaN()
    })

    test('Infinity returns Infinity', () => {
      expect(ceil(Infinity)).toBe(Infinity)
      expect(ceil(Infinity, 2)).toBe(Infinity)
    })

    test('-Infinity returns -Infinity', () => {
      expect(ceil(-Infinity)).toBe(-Infinity)
      expect(ceil(-Infinity, 2)).toBe(-Infinity)
    })

    test('Number.MAX_SAFE_INTEGER is unchanged', () => {
      expect(ceil(Number.MAX_SAFE_INTEGER)).toBe(Number.MAX_SAFE_INTEGER)
    })

    test('very small numbers in exponential notation round up correctly', () => {
      expect(ceil(1e-10, 2)).toBe(0.01)
    })
  })

  describe('precision edge cases and coercion', () => {
    test('undefined precision is treated as 0', () => {
      expect(ceil(4.006, undefined)).toBe(5)
    })

    test('null precision is treated as 0', () => {
      expect(ceil(4.006, null as unknown as number)).toBe(5)
    })

    test('very large precision does not throw', () => {
      expect(() => ceil(1.5, 1000)).not.toThrow()
      expect(ceil(1.5, 1000)).toBe(1.5)
    })

    test('very small precision does not throw', () => {
      expect(() => ceil(1.5, -1000)).not.toThrow()
    })

    test('numeric string input is coerced', () => {
      expect(ceil('4.006' as unknown as number)).toBe(5)
      expect(ceil('6.004' as unknown as number, 2)).toBe(6.01)
    })

    test('non-numeric string returns NaN', () => {
      expect(ceil('abc' as unknown as number, 2)).toBeNaN()
    })

    test('fractional precision is truncated to an integer', () => {
      expect(ceil(6.004, 2.7)).toBe(6.01)
    })
  })

  describe('return type', () => {
    test('always returns a number', () => {
      expect(typeof ceil(1.234, 2)).toBe('number')
      expect(typeof ceil(1)).toBe('number')
    })
  })
})
