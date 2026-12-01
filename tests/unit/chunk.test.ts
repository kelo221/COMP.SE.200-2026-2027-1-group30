import { describe, expect, test } from 'bun:test'
import chunk from '../../src/chunk.js'
import { makeCatalogue } from '../fixtures/products'

// Oracle: JSDoc of src/chunk.js + S1/S3 pagination rules.

describe('chunk — unit tests: JSDoc examples', () => {
  test("chunk(['a','b','c','d'], 2) => [['a','b'], ['c','d']]", () => {
    expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']])
  })

  test("chunk(['a','b','c','d'], 3) => [['a','b','c'], ['d']]", () => {
    expect(chunk(['a', 'b', 'c', 'd'], 3)).toEqual([['a', 'b', 'c'], ['d']])
  })
})

describe('chunk — unit tests: S1 pagination', () => {
  test('25 products with page size 10 give pages of 10, 10 and 5', () => {
    const pages = chunk(makeCatalogue(25), 10)
    expect(pages.map((p: unknown[]) => p.length)).toEqual([10, 10, 5])
  })

  test('every product appears exactly once and in order', () => {
    const catalogue = makeCatalogue(7)
    expect(chunk(catalogue, 3).flat()).toEqual(catalogue)
  })

  test('exact multiple of page size has no empty trailing page', () => {
    expect(chunk([1, 2, 3, 4, 5, 6], 3)).toEqual([[1, 2, 3], [4, 5, 6]])
  })

  test('page size larger than result count gives one page', () => {
    expect(chunk([1, 2], 10)).toEqual([[1, 2]])
  })

  test('page size equal to result count gives one page', () => {
    expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]])
  })

  test('default size is 1', () => {
    expect(chunk([1, 2, 3])).toEqual([[1], [2], [3]])
  })

  test('input array is not mutated', () => {
    const arr = [1, 2, 3, 4]
    chunk(arr, 2)
    expect(arr).toEqual([1, 2, 3, 4])
  })
})

describe('chunk — unit tests: S3 re-pagination after deletion', () => {
  test('removing the only item on the last page reduces page count by one', () => {
    const before = makeCatalogue(11)
    const after = before.slice(0, 10)
    expect(chunk(before, 5)).toHaveLength(3)
    expect(chunk(after, 5)).toHaveLength(2)
    expect(chunk(after, 5)[1]).toEqual(after.slice(5, 10))
  })
})

describe('chunk — unit tests: size boundaries and invalid input (BVA / negative)', () => {
  test('size 0 returns []', () => {
    expect(chunk([1, 2], 0)).toEqual([])
  })

  test('negative size returns []', () => {
    expect(chunk([1, 2], -1)).toEqual([])
  })

  test('fractional size is truncated (2.7 -> 2)', () => {
    expect(chunk([1, 2, 3], 2.7)).toEqual([[1, 2], [3]])
  })

  test('numeric string size is converted', () => {
    expect(chunk([1, 2, 3, 4], '2' as unknown as number)).toEqual([[1, 2], [3, 4]])
  })

  test('empty array returns []', () => {
    expect(chunk([], 2)).toEqual([])
  })

  test('null and undefined array return []', () => {
    expect(chunk(null as unknown as unknown[], 2)).toEqual([])
    expect(chunk(undefined as unknown as unknown[], 2)).toEqual([])
  })})
