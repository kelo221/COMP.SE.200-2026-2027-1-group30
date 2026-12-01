// AI-GENERATED TEST SUITE — produced by ZCode (model id 5f3d9e58-39df-4596-83ce-771903945db3/claude-opus-5-5)
// on 29.11.2026 from the prompt recorded in docs/ai-test-generation.md (prompt P1, function: filter).
// Committed without manual edits to assertions. See docs/ai-test-generation.md for the review notes.
import { describe, expect, jest, test } from 'bun:test'
import filter from '../../src/filter.js'

interface Product {
  id: number
  name: string
  category?: string
  price: number
  producer: string
  inStock: boolean
}

const catalogue: Product[] = [
  { id: 1, name: 'Organic Apples', category: 'Fruit', price: 3.49, producer: 'Green Farm', inStock: true },
  { id: 2, name: 'Whole Milk', category: 'Dairy', price: 1.29, producer: 'Happy Cow', inStock: true },
  { id: 3, name: 'Sourdough Bread', category: 'Bakery', price: 4.99, producer: 'Local Bakery', inStock: false },
  { id: 4, name: 'Cheddar Cheese', category: 'Dairy', price: 6.5, producer: 'Happy Cow', inStock: true },
  { id: 5, name: 'Honey', price: 8.0, producer: 'Bee Happy', inStock: true },
]

describe('filter — AI-generated suite (ZCode)', () => {
  describe('documented example', () => {
    test('returns only active users', () => {
      const users = [
        { user: 'barney', active: true },
        { user: 'fred', active: false },
      ]
      expect(filter(users, ({ active }: { active: boolean }) => active)).toEqual([{ user: 'barney', active: true }])
    })
  })

  describe('basic filtering', () => {
    test('filters numbers by a condition', () => {
      expect(filter([1, 2, 3, 4, 5, 6], (n: number) => n % 2 === 0)).toEqual([2, 4, 6])
    })

    test('returns all elements when predicate is always true', () => {
      expect(filter([1, 2, 3], () => true)).toEqual([1, 2, 3])
    })

    test('returns an empty array when predicate is always false', () => {
      expect(filter([1, 2, 3], () => false)).toEqual([])
    })

    test('preserves the original order of elements', () => {
      expect(filter([5, 1, 4, 2, 3], (n: number) => n > 2)).toEqual([5, 4, 3])
    })

    test('keeps duplicate values', () => {
      expect(filter([1, 1, 2, 2], (n: number) => n === 1)).toEqual([1, 1])
    })
  })

  describe('e-commerce product filtering', () => {
    test('filters by category', () => {
      const dairy = filter(catalogue, (p: Product) => p.category === 'Dairy')
      expect(dairy.map((p: Product) => p.id)).toEqual([2, 4])
    })

    test('filters by price range', () => {
      const affordable = filter(catalogue, (p: Product) => p.price >= 1 && p.price <= 5)
      expect(affordable.map((p: Product) => p.id)).toEqual([1, 2, 3])
    })

    test('filters by producer', () => {
      expect(filter(catalogue, (p: Product) => p.producer === 'Happy Cow')).toHaveLength(2)
    })

    test('filters by name substring (case-insensitive)', () => {
      const result = filter(catalogue, (p: Product) => p.name.toLowerCase().includes('milk'))
      expect(result).toEqual([catalogue[1]])
    })

    test('combines multiple criteria', () => {
      const result = filter(catalogue, (p: Product) => p.category === 'Dairy' && p.inStock && p.price < 5)
      expect(result).toEqual([catalogue[1]])
    })

    test('handles products with missing optional category', () => {
      const uncategorised = filter(catalogue, (p: Product) => p.category === undefined)
      expect(uncategorised).toEqual([catalogue[4]])
    })

    test('returns an empty array when no products match the search', () => {
      expect(filter(catalogue, (p: Product) => p.producer === 'Nobody')).toEqual([])
    })
  })

  describe('predicate invocation', () => {
    test('calls the predicate once per element', () => {
      const predicate = jest.fn(() => true)
      filter([10, 20, 30], predicate)
      expect(predicate).toHaveBeenCalledTimes(3)
    })

    test('passes (value, index, array) to the predicate', () => {
      const arr = ['a', 'b']
      const predicate = jest.fn(() => true)
      filter(arr, predicate)
      expect(predicate).toHaveBeenNthCalledWith(1, 'a', 0, arr)
      expect(predicate).toHaveBeenNthCalledWith(2, 'b', 1, arr)
    })

    test('can filter by index', () => {
      expect(filter(['a', 'b', 'c', 'd'], (_: string, i: number) => i % 2 === 0)).toEqual(['a', 'c'])
    })

    test('does not call the predicate for an empty array', () => {
      const predicate = jest.fn(() => true)
      filter([], predicate)
      expect(predicate).not.toHaveBeenCalled()
    })
  })

  describe('truthy / falsy predicate results', () => {
    test('treats truthy non-boolean values as a match', () => {
      expect(filter([1, 2, 3], (n: number) => (n === 2 ? 'yes' : ''))).toEqual([2])
    })

    test('filters out falsy values with an identity predicate', () => {
      expect(filter([0, 1, '', 'a', null, undefined, NaN, false, true], (v: unknown) => v)).toEqual([1, 'a', true])
    })
  })

  describe('immutability', () => {
    test('returns a new array instance', () => {
      const arr = [1, 2, 3]
      const result = filter(arr, () => true)
      expect(result).not.toBe(arr)
    })

    test('does not modify the input array', () => {
      const arr = [1, 2, 3, 4]
      filter(arr, (n: number) => n > 2)
      expect(arr).toEqual([1, 2, 3, 4])
    })

    test('keeps object references (shallow copy)', () => {
      const result = filter(catalogue, (p: Product) => p.id === 1)
      expect(result[0]).toBe(catalogue[0])
    })
  })

  describe('edge cases and invalid input', () => {
    test('empty array returns an empty array', () => {
      expect(filter([], () => true)).toEqual([])
    })

    test('null array returns an empty array', () => {
      expect(filter(null as unknown as unknown[], () => true)).toEqual([])
    })

    test('undefined array returns an empty array', () => {
      expect(filter(undefined as unknown as unknown[], () => true)).toEqual([])
    })

    test('works with array-like objects', () => {
      const arrayLike = { 0: 'x', 1: 'y', length: 2 }
      expect(filter(arrayLike as unknown as string[], (v: string) => v === 'y')).toEqual(['y'])
    })

    test('works with a single-element array', () => {
      expect(filter([42], (n: number) => n === 42)).toEqual([42])
    })

    test('throws when predicate is not a function', () => {
      expect(() => filter([1], undefined as unknown as () => boolean)).toThrow(TypeError)
    })

    test('propagates errors thrown by the predicate', () => {
      expect(() =>
        filter([1, 2], () => {
          throw new Error('predicate failed')
        }),
      ).toThrow('predicate failed')
    })

    test('always returns an array', () => {
      expect(Array.isArray(filter([1, 2], () => false))).toBe(true)
    })
  })
})
