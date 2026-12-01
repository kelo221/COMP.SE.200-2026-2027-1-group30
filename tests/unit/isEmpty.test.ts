import { describe, expect, test } from 'bun:test'
import isEmpty from '../../src/isEmpty.js'

// Oracle: JSDoc of src/isEmpty.js + S2/S3 mandatory-field validation.

describe('isEmpty — unit tests: JSDoc examples', () => {
  test('null is empty', () => {
    expect(isEmpty(null)).toBeTrue()
  })

  test('true is empty', () => {
    expect(isEmpty(true)).toBeTrue()
  })

  test('1 is empty', () => {
    expect(isEmpty(1)).toBeTrue()
  })

  test('[1, 2, 3] is not empty', () => {
    expect(isEmpty([1, 2, 3])).toBeFalse()
  })

  test("'abc' is not empty", () => {
    expect(isEmpty('abc')).toBeFalse()
  })

  test("{ 'a': 1 } is not empty", () => {
    expect(isEmpty({ a: 1 })).toBeFalse()
  })
})

describe('isEmpty — unit tests: mandatory product fields (S2/S3)', () => {
  test('undefined (omitted field) is empty', () => {
    expect(isEmpty(undefined)).toBeTrue()
  })

  test("'' (blank field) is empty", () => {
    expect(isEmpty('')).toBeTrue()
  })

  test('whitespace-only string is NOT considered empty (caller must trim first)', () => {
    // JSDoc: strings are empty if their length is 0, so ' ' is not empty.
    expect(isEmpty('   ')).toBeFalse()
  })

  test('empty payload object is empty', () => {
    expect(isEmpty({})).toBeTrue()
  })

  test('number fields: 0, NaN and a price are all "empty" (numbers have no length)', () => {
    // Documents the JSDoc behaviour: isEmpty is not suitable for validating numeric prices.
    expect(isEmpty(0)).toBeTrue()
    expect(isEmpty(NaN)).toBeTrue()
    expect(isEmpty(4.99)).toBeTrue()
  })
})

describe('isEmpty — unit tests: collections (EP per type)', () => {
  test('empty and non-empty arrays', () => {
    expect(isEmpty([])).toBeTrue()
    expect(isEmpty([undefined])).toBeFalse()
  })

  test('Map and Set use size', () => {
    expect(isEmpty(new Map())).toBeTrue()
    expect(isEmpty(new Map([['a', 1]]))).toBeFalse()
    expect(isEmpty(new Set())).toBeTrue()
    expect(isEmpty(new Set([1]))).toBeFalse()
  })

  test('arguments object uses length', () => {
    const empty = (function (..._: unknown[]) { return arguments })()
    const full = (function (..._: unknown[]) { return arguments })(1)
    expect(isEmpty(empty)).toBeTrue()
    expect(isEmpty(full)).toBeFalse()
  })

  test('typed arrays and buffers use length', () => {
    expect(isEmpty(new Uint8Array(0))).toBeTrue()
    expect(isEmpty(new Uint8Array(2))).toBeFalse()
    expect(isEmpty(Buffer.alloc(0))).toBeTrue()
  })

  test('jQuery-like array-like with splice uses length', () => {
    expect(isEmpty({ length: 0, splice() {} })).toBeTrue()
    expect(isEmpty({ 0: 'a', length: 1, splice() {} })).toBeFalse()
  })

  test('plain array-like without splice is checked by own keys', () => {
    expect(isEmpty({ length: 0 })).toBeFalse()
  })
})

describe('isEmpty — unit tests: objects and prototypes', () => {
  test('inherited enumerable properties do not count', () => {
    const obj = Object.create({ inherited: 1 })
    expect(isEmpty(obj)).toBeTrue()
  })

  test('prototype object with own keys is not empty', () => {
    function Ctor() {}
    Ctor.prototype.a = 1
    expect(isEmpty(Ctor.prototype)).toBeFalse()
  })

  test('empty prototype object is empty', () => {
    function Ctor() {}
    expect(isEmpty(Ctor.prototype)).toBeTrue()
  })})
