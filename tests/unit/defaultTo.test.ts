import { describe, expect, test } from 'bun:test'
import defaultTo from '../../src/defaultTo.js'

// Oracle: JSDoc of src/defaultTo.js ("returned if value is NaN, null, or undefined")
// + S1/S2 fallback labels for blank optional fields (category, contents).

describe('defaultTo — unit tests: JSDoc examples', () => {
  test('defaultTo(1, 10) => 1', () => {
    expect(defaultTo(1, 10)).toBe(1)
  })

  test('defaultTo(undefined, 10) => 10', () => {
    expect(defaultTo(undefined, 10)).toBe(10)
  })
})

describe('defaultTo — unit tests: values that trigger the default', () => {
  test('null returns the default', () => {
    expect(defaultTo(null, 'Uncategorised')).toBe('Uncategorised')
  })

  test('NaN returns the default (e.g. unparsable price)', () => {
    expect(defaultTo(NaN, 0)).toBe(0)
  })
})

describe('defaultTo — unit tests: falsy values that must be kept (EP)', () => {
  test('0 is kept', () => {
    expect(defaultTo(0, 10)).toBe(0)
  })

  test('empty string is kept', () => {
    expect(defaultTo('', 'Uncategorised')).toBe('')
  })
})

describe('defaultTo — unit tests: object identity', () => {
  test('object value is returned by reference', () => {
    const obj = { a: 1 }
    expect(defaultTo(obj, {})).toBe(obj)
  })
})
