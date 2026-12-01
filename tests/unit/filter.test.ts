import { describe, expect, test } from 'bun:test'
import filter from '../../src/filter.js'
import { makeCatalogue, products, type Product } from '../fixtures/products'

// Scenario-level filter tests (S1 search, S3 post-deletion). The Part 1 pre-planned cases are in
// tests/planned/filter.planned.test.ts and the AI-generated suite in tests/ai/filter.ai.test.ts.

describe('filter — unit tests: JSDoc example', () => {
  test('filters users by active flag', () => {
    const users = [
      { user: 'barney', active: true },
      { user: 'fred', active: false },
    ]
    expect(filter(users, ({ active }: { active: boolean }) => active)).toEqual([users[0]])
  })
})

describe('filter — unit tests: S1 catalogue search', () => {
  test('case-insensitive name search', () => {
    const q = 'bread'
    expect(filter(products, (p: Product) => p.name.toLowerCase().includes(q))).toEqual([products[1]])
  })

  test('blank optional category can be filtered out', () => {
    expect(filter(products, (p: Product) => Boolean(p.category))).toHaveLength(2)
  })

  test('order of matching items is preserved', () => {
    const catalogue = makeCatalogue(10)
    const result = filter(catalogue, (p: Product) => p.category === 'Bakery')
    expect(result.map((p: Product) => p.name)).toEqual([
      'Product 1', 'Product 3', 'Product 5', 'Product 7', 'Product 9',
    ])
  })

  test('search with no matches returns an empty list that renders as "no results"', () => {
    const result = filter(products, (p: Product) => p.producer === 'Unknown')
    expect(result).toEqual([])
    expect(result.length).toBe(0)
  })
})

describe('filter — unit tests: S3 post-deletion', () => {
  test('deleted product no longer appears', () => {
    const deleted = 'Rye Bread'
    const result = filter(products, (p: Product) => p.name !== deleted)
    expect(result.map((p: Product) => p.name)).toEqual(['Oat Milk', 'Berry Jam'])
  })

  test('deleting the only product leaves an empty catalogue', () => {
    expect(filter([products[0]], (p: Product) => p.name !== 'Oat Milk')).toEqual([])
  })
})
