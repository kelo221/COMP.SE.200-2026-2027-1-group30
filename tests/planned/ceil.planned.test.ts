import { describe, expect, test } from 'bun:test'
import ceil from '../../src/ceil.js'

// Implements the Part 1 test plan exactly as designed:
//   Section 6.2, Function 1 (TC-CEIL-01..08) and Appendix D, Table D.1 (TC-CEIL-09..14).
// Inputs and expected values are copied from the plan; they are NOT adjusted to the observed behaviour.
// Stubbing / mocking: none (ceil delegates only to .internal/createRound.js, assumed working).

describe('ceil — Part 1 pre-planned test cases (TC-CEIL, Section 6.2)', () => {
  test('TC-CEIL-01: EP valid — positive sub-cent EUR amount rounds up to 2 decimals', () => {
    expect(ceil(6.004, 2)).toBe(6.01)
  })

  test('TC-CEIL-02: BVA — exact 2-decimal EUR price is not over-rounded', () => {
    expect(ceil(12.5, 2)).toBe(12.5)
  })

  test('TC-CEIL-03: EP default param — omitted precision defaults to 0', () => {
    expect(ceil(4.006)).toBe(5)
  })

  test('TC-CEIL-04: EP negative precision — round bulk amount up to hundreds', () => {
    expect(ceil(6040, -2)).toBe(6100)
  })

  test('TC-CEIL-05: BVA negative value — rounds up toward zero, not away', () => {
    expect(ceil(-4.006, 2)).toBe(-4)
  })

  test('TC-CEIL-06: BVA zero — zero cart total at 2-decimal precision', () => {
    expect(ceil(0, 2)).toBe(0)
  })

  test('TC-CEIL-07: BVA tiny remainder — minimal fraction past the 2nd decimal', () => {
    expect(ceil(1.000001, 2)).toBe(1.01)
  })

  test('TC-CEIL-08: invalid — NaN from a malformed price field', () => {
    expect(ceil(NaN, 2)).toBeNaN()
  })
})

describe('ceil — Part 1 pre-planned extended test cases (TC-CEIL, Appendix D.1)', () => {
  test('TC-CEIL-09: BVA signed zero — -0 is preserved at default precision', () => {
    expect(Object.is(ceil(-0, 0), -0)).toBeTrue()
  })

  test('TC-CEIL-10: BVA rollover — 19.991 rounds up to the next whole euro', () => {
    expect(ceil(19.991, 2)).toBe(20)
  })

  test('TC-CEIL-11: BVA extreme precision — precision above 292 is clamped', () => {
    let result: number | undefined
    expect(() => { result = ceil(1.23, 300) }).not.toThrow()
    expect(result).toBe(1.23)
  })

  test('TC-CEIL-12: type coercion — null precision is treated as default 0', () => {
    expect(ceil(6.004, null as unknown as number)).toBe(7)
  })

  test('TC-CEIL-13: type coercion — numeric string from a raw form field', () => {
    expect(ceil('6.004' as unknown as number, 2)).toBe(6.01)
  })

  test('TC-CEIL-14: BVA non-finite — +Infinity and -Infinity are preserved', () => {
    expect(ceil(Infinity, 2)).toBe(Infinity)
    expect(ceil(-Infinity, 2)).toBe(-Infinity)
  })
})
