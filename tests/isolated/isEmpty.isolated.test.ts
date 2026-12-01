import { beforeEach, describe, expect, jest, mock, test } from 'bun:test'

// Isolated unit tests: isEmpty.js with its src/ dependencies (isArrayLike, isArguments, isBuffer, isTypedArray)
// replaced by test doubles. .internal/ helpers (getTag, isPrototype) are assumed working and left real.
// Run separately (`bun run test:isolated`) because mock.module() replaces modules for the whole process.

const isArrayLikeStub = jest.fn((value: any) => value != null && typeof value !== 'function' && Number.isInteger(value.length) && value.length >= 0)
const isArgumentsStub = jest.fn((_: unknown) => false)
const isBufferStub = jest.fn((_: unknown) => false)
const isTypedArrayStub = jest.fn((_: unknown) => false)

mock.module('../../src/isArrayLike.js', () => ({ default: isArrayLikeStub }))
mock.module('../../src/isArguments.js', () => ({ default: isArgumentsStub }))
mock.module('../../src/isBuffer.js', () => ({ default: isBufferStub }))
mock.module('../../src/isTypedArray.js', () => ({ default: isTypedArrayStub }))

const { default: isEmpty } = await import('../../src/isEmpty.js')

describe('isEmpty — isolated unit tests (array-like helpers stubbed)', () => {
  beforeEach(() => {
    for (const stub of [isArrayLikeStub, isArgumentsStub, isBufferStub, isTypedArrayStub]) stub.mockClear()
  })

  test('null and undefined return true before any helper is called', () => {
    expect(isEmpty(null)).toBeTrue()
    expect(isEmpty(undefined)).toBeTrue()
    expect(isArrayLikeStub).not.toHaveBeenCalled()
  })

  test('arrays and strings use length', () => {
    expect(isEmpty([])).toBeTrue()
    expect(isEmpty(['x'])).toBeFalse()
    expect(isEmpty('')).toBeTrue()
    expect(isEmpty('x')).toBeFalse()
  })

  test('array-like reported as Buffer uses length', () => {
    isBufferStub.mockImplementation(() => true)
    expect(isEmpty({ length: 0 })).toBeTrue()
    expect(isEmpty({ length: 2 })).toBeFalse()
    isBufferStub.mockImplementation(() => false)
  })

  test('array-like reported as typed array uses length', () => {
    isTypedArrayStub.mockImplementationOnce(() => true)
    expect(isEmpty({ length: 0 })).toBeTrue()
  })

  test('array-like reported as arguments uses length', () => {
    isArgumentsStub.mockImplementationOnce(() => true)
    expect(isEmpty({ length: 3 })).toBeFalse()
  })

  test('array-like that is none of the known kinds falls through to the own-key check', () => {
    expect(isEmpty({ length: 0 })).toBeFalse()
    expect(isBufferStub).toHaveBeenCalled()
    expect(isTypedArrayStub).toHaveBeenCalled()
    expect(isArgumentsStub).toHaveBeenCalled()
  })

  test('when isArrayLike says false, arrays are judged by own keys', () => {
    isArrayLikeStub.mockImplementationOnce(() => false)
    expect(isEmpty([])).toBeTrue()
  })

  test('Map and Set use size (getTag is real)', () => {
    expect(isEmpty(new Map())).toBeTrue()
    expect(isEmpty(new Set([1]))).toBeFalse()
  })

  test('prototype objects are judged by Object.keys', () => {
    function Ctor() {}
    expect(isEmpty(Ctor.prototype)).toBeTrue()
  })

  test('plain objects use own enumerable keys', () => {
    expect(isEmpty({})).toBeTrue()
    expect(isEmpty({ name: 'Oat Milk' })).toBeFalse()
  })
})
