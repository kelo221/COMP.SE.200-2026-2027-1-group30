import { describe, expect, test } from 'bun:test'
import upperFirst from '../../src/upperFirst.js'

// Oracle: JSDoc of src/upperFirst.js + S2 rule "first word of a sentence starts with an upper-case letter".

describe('upperFirst — unit tests: JSDoc examples', () => {
  test("upperFirst('fred') => 'Fred'", () => {
    expect(upperFirst('fred')).toBe('Fred')
  })

  test("upperFirst('FRED') => 'FRED'", () => {
    expect(upperFirst('FRED')).toBe('FRED')
  })
})

describe('upperFirst — unit tests: product descriptions (S2)', () => {
  test('only the first character changes; the rest is kept as is', () => {
    expect(upperFirst('oat milk from FINLAND, 1L')).toBe('Oat milk from FINLAND, 1L')
  })

  test('Finnish initial letter is upper-cased', () => {
    expect(upperFirst('äidin leipä')).toBe('Äidin leipä')  })

  test('sentence check: a correctly capitalised description is unchanged', () => {
    const description = 'Fresh rye bread.'
    expect(upperFirst(description) === description).toBeTrue()
  })

  test('sentence check: a lowercase description is detected', () => {
    const description = 'fresh rye bread.'
    expect(upperFirst(description) === description).toBeFalse()
  })})

describe('upperFirst — unit tests: non-letter first characters', () => {
  test('leading whitespace is not skipped', () => {
    expect(upperFirst(' fred')).toBe(' fred')
  })

  test('leading digit is unchanged', () => {
    expect(upperFirst('1kg bag')).toBe('1kg bag')
  })

  test('astral emoji at start is kept intact (no broken surrogate pair)', () => {
    expect(upperFirst('😀abc')).toBe('😀abc')
  })})

describe('upperFirst — unit tests: empty and missing input', () => {
  test("empty string returns ''", () => {
    expect(upperFirst('')).toBe('')
  })

  test("omitted argument defaults to ''", () => {
    expect((upperFirst as (s?: string) => string)()).toBe('')
  })

  test("null returns ''", () => {
    expect(upperFirst(null as unknown as string)).toBe('')
  })
})
