import { beforeEach, describe, expect, jest, mock, test } from 'bun:test'

// Isolated unit tests: toNumber.js with its src/ dependencies (isObject.js, isSymbol.js) replaced by test doubles.
// Run separately (`bun run test:isolated`) because mock.module() replaces modules for the whole process.

const isObjectStub = jest.fn((value: unknown): boolean => value != null && (typeof value === 'object' || typeof value === 'function'))
const isSymbolStub = jest.fn((value: unknown): boolean => typeof value === 'symbol')

mock.module('../../src/isObject.js', () => ({ default: isObjectStub }))
mock.module('../../src/isSymbol.js', () => ({ default: isSymbolStub }))

const { default: toNumber } = await import('../../src/toNumber.js')

describe('toNumber — isolated unit tests (isObject and isSymbol stubbed)', () => {
  beforeEach(() => {
    isObjectStub.mockClear()
    isSymbolStub.mockClear()
  })

  test('number fast path does not consult any dependency', () => {
    expect(toNumber(4.5)).toBe(4.5)
    expect(isSymbolStub).not.toHaveBeenCalled()
    expect(isObjectStub).not.toHaveBeenCalled()
  })

  test('value reported as symbol returns NaN without the object branch', () => {
    isSymbolStub.mockImplementationOnce(() => true)
    expect(toNumber('12')).toBeNaN()
    expect(isObjectStub).not.toHaveBeenCalled()
  })

  test('object branch uses valueOf()', () => {
    const value = { valueOf: jest.fn(() => 9) }
    expect(toNumber(value)).toBe(9)
    expect(value.valueOf).toHaveBeenCalledTimes(1)
  })

  test('object whose valueOf returns an object is converted via that object\'s string form', () => {
    const value = { valueOf: () => ({ toString: () => ' 0b10 ' }) }
    expect(toNumber(value)).toBe(2)
  })

  test('isObject is checked twice for objects (value, then valueOf result)', () => {
    toNumber({ valueOf: () => 1 })
    expect(isObjectStub).toHaveBeenCalledTimes(2)
  })

  test('non-object, non-string values use unary plus', () => {
    expect(toNumber(true)).toBe(1)
    expect(toNumber(undefined)).toBeNaN()
  })

  test('strings are trimmed and parsed', () => {
    expect(toNumber(' 0o10 ')).toBe(8)
    expect(toNumber('-0x10')).toBeNaN()
    expect(toNumber(' 2.49 ')).toBe(2.49)
  })
})
