import { describe, expect, jest, test } from 'bun:test'
import reduce from '../../src/reduce.js'
import { cart, type CartItem } from '../fixtures/products'

// Oracle: JSDoc of src/reduce.js + S1 cart total / S3 batch summary use cases.

describe('reduce — unit tests: JSDoc examples', () => {
  test('sums an array with an initial accumulator', () => {
    expect(reduce([1, 2], (sum: number, n: number) => sum + n, 0)).toBe(3)
  })

  test('groups object keys by value', () => {
    const result = reduce(
      { a: 1, b: 2, c: 1 },
      (acc: Record<string, string[]>, value: number, key: string) => {
        (acc[value] || (acc[value] = [])).push(key)
        return acc
      },
      {},
    )
    expect(result).toEqual({ '1': ['a', 'c'], '2': ['b'] })
  })
})

describe('reduce — unit tests: arrays (S1 cart total)', () => {
  test('cart total from line subtotals', () => {
    const total = reduce(cart, (sum: number, item: CartItem) => sum + item.product.price * item.quantity, 0)
    expect(total).toBeCloseTo(21.68, 10)
  })

  test('without accumulator the first element is the initial value', () => {
    const spy = jest.fn((a: number, b: number, _i: number, _c: number[]) => a + b)
    expect(reduce([5, 1, 2], spy)).toBe(8)
    expect(spy).toHaveBeenCalledTimes(2)
    expect(spy.mock.calls[0]).toEqual([5, 1, 1, [5, 1, 2]])
  })

  test('iteratee receives (accumulator, value, index, collection)', () => {
    const arr = [10, 20]
    const spy = jest.fn((acc: number, v: number, _i: number, _c: number[]) => acc + v)
    reduce(arr, spy, 0)
    expect(spy.mock.calls).toEqual([
      [0, 10, 0, arr],
      [10, 20, 1, arr],
    ])
  })

  test('single element without accumulator: iteratee is never called', () => {
    const spy = jest.fn()
    expect(reduce([42], spy)).toBe(42)
    expect(spy).not.toHaveBeenCalled()
  })

  test('empty array with accumulator returns the accumulator', () => {
    expect(reduce([], (a: number, b: number) => a + b, 0)).toBe(0)
  })

  test('empty array without accumulator returns undefined', () => {
    expect(reduce([], (a: number, b: number) => a + b)).toBeUndefined()
  })

  test('undefined passed explicitly as accumulator counts as given', () => {
    const spy = jest.fn((acc: unknown, v: number) => v)
    reduce([1, 2], spy, undefined)
    expect(spy).toHaveBeenCalledTimes(2)
    expect(spy.mock.calls[0][0]).toBeUndefined()
  })

  test('input array is not mutated', () => {
    const arr = [1, 2, 3]
    reduce(arr, (a: number, b: number) => a + b, 0)
    expect(arr).toEqual([1, 2, 3])
  })
})

describe('reduce — unit tests: objects and nullish collections (S3 batch summary)', () => {
  test('object values without accumulator', () => {
    expect(reduce({ a: 1, b: 2 }, (a: number, b: number) => a + b)).toBe(3)
  })

  test('import summary: count valid and rejected rows', () => {
    const rows = [
      { name: 'Oat Milk', price: 2.49 },
      { name: '', price: 3 },
      { name: 'Jam', price: -1 },
    ]
    const summary = reduce(
      rows,
      (acc: { ok: number; rejected: number }, r: { name: string; price: number }) =>
        r.name && r.price > 0 ? { ...acc, ok: acc.ok + 1 } : { ...acc, rejected: acc.rejected + 1 },
      { ok: 0, rejected: 0 },
    )
    expect(summary).toEqual({ ok: 1, rejected: 2 })
  })

  test('null collection returns the accumulator', () => {
    expect(reduce(null as unknown as number[], (a: number, b: number) => a + b, 7)).toBe(7)
  })
})
