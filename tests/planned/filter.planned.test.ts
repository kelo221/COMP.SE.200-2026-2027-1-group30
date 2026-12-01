import { describe, expect, jest, test } from 'bun:test'
import filter from '../../src/filter.js'
import { products, type Product } from '../fixtures/products'

// Implements the Part 1 test plan exactly as designed:
//   Section 6.2, Function 2 (TC-FILT-01..08) and Appendix D, Table D.2 (TC-FILT-09..14).
// Inputs and expected values are copied from the plan; they are NOT adjusted to the observed behaviour.
// Stubbing / mocking: jest.fn() spies wrap the predicate where the plan asks for call verification.

describe('filter — Part 1 pre-planned test cases (TC-FILT, Section 6.2)', () => {
  test('TC-FILT-01: EP partial match — multi-attribute filter (producer & price)', () => {
    const result = filter(products, (p: Product) => p.producer === 'Kaslink' && p.price <= 3.0)
    expect(result).toEqual([products[0]])
    expect(result).toHaveLength(1)
  })

  test('TC-FILT-02: BVA zero matches — search query matching no items', () => {
    const result = filter(products, (p: Product) => p.category === 'Meat')
    expect(result).toEqual([])
    expect(result).toHaveLength(0)
  })

  test('TC-FILT-03: BVA all match & immutability — returns a new array', () => {
    const snapshot = structuredClone(products)
    const result = filter(products, (p: Product) => p.price > 0)
    expect(result).toEqual([...products])
    expect(result).toHaveLength(3)
    expect(result).not.toBe(products)
    expect(products).toEqual(snapshot)
  })

  test('TC-FILT-04: BVA empty array + spy — predicate is never called', () => {
    const spy = jest.fn(() => true)
    const result = filter([], spy)
    expect(result).toEqual([])
    expect(result).toHaveLength(0)
    expect(spy).toHaveBeenCalledTimes(0)
  })

  test('TC-FILT-05: BVA single element — non-matching 1-item array after S3 deletion', () => {
    const result = filter([products[0]], (p: Product) => p.price < 2.0)
    expect(result).toEqual([])
    expect(result).toHaveLength(0)
  })

  test('TC-FILT-06: spy contract — (value, index, array) arguments and call order', () => {
    const array = ['Oat Milk', 'Rye Bread']
    const spy = jest.fn((_: string, i: number) => i === 1)
    const result = filter(array, spy)
    expect(result).toEqual(['Rye Bread'])
    expect(spy).toHaveBeenCalledTimes(2)
    expect(spy).toHaveBeenNthCalledWith(1, 'Oat Milk', 0, array)
    expect(spy).toHaveBeenNthCalledWith(2, 'Rye Bread', 1, array)
  })

  test('TC-FILT-07: EP truthy/falsy coercion — non-boolean predicate return values', () => {
    const items = [{ id: 1, stock: 5 }, { id: 2, stock: 0 }, { id: 3, stock: null }]
    expect(filter(items, (x: { stock: number | null }) => x.stock)).toEqual([{ id: 1, stock: 5 }])
  })

  test('TC-FILT-08: invalid / nullish + spy — null array does not throw', () => {
    const spy = jest.fn(() => true)
    let result: unknown
    expect(() => { result = filter(null as unknown as Product[], spy) }).not.toThrow()
    expect(result).toEqual([])
    expect(result).toHaveLength(0)
    expect(spy).toHaveBeenCalledTimes(0)
  })
})

describe('filter — Part 1 pre-planned extended test cases (TC-FILT, Appendix D.2)', () => {
  test('TC-FILT-09: invalid / nullish + spy — undefined collection', () => {
    const spy = jest.fn(() => true)
    const result = filter(undefined as unknown as Product[], spy)
    expect(result).toEqual([])
    expect(result).toHaveLength(0)
    expect(spy).toHaveBeenCalledTimes(0)
  })

  test('TC-FILT-10: BVA single-element match — returns a new 1-item array', () => {
    const array = [products[1]]
    const result = filter(array, (p: Product) => p.category === 'Bakery')
    expect(result).toEqual([products[1]])
    expect(result).toHaveLength(1)
    expect(result).not.toBe(array)
  })

  test('TC-FILT-11: EP Unicode / Nordic text — Finnish characters in search', () => {
    const items = [{ name: 'Luomu Ruisleipä' }, { name: 'Kauramaito' }]
    expect(filter(items, (p: { name: string }) => p.name.includes('ä'))).toEqual([{ name: 'Luomu Ruisleipä' }])
  })

  test('TC-FILT-12: BVA sparse array — visits all 3 indices', () => {
    // eslint-disable-next-line no-sparse-arrays
    const sparse = ['a', , 'c']
    const spy = jest.fn((v: string | undefined) => v !== undefined)
    expect(filter(sparse, spy)).toEqual(['a', 'c'])
    expect(spy).toHaveBeenCalledTimes(3)
  })

  test('TC-FILT-13: invalid callback — null predicate on non-empty array throws TypeError', () => {
    expect(() => filter(products, null as unknown as () => boolean)).toThrow(TypeError)
  })

  test('TC-FILT-14: error propagation — predicate exception is not masked', () => {
    expect(() => filter(products, () => { throw new Error('Filter error') })).toThrow('Filter error')
  })
})
