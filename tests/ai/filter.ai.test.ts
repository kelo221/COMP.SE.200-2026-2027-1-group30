/*
* AI-GENERATED TEST SUITE
* Produced by TUNI M365 Copilot
*/

import { describe, expect, it } from 'bun:test'
import filter from '../../src/filter.js'

describe('filter — AI-generated suite (M365 Copilot, minimal', () => {
  it('returns elements that match the predicate', () => {
    const users = [
      { user: 'barney', active: true },
      { user: 'fred', active: false },
    ]

    // MANUAL FIX: Fix TypeScript typing
    expect(filter(users, (u: (typeof users)[number]) => u.active)).toEqual([
      { user: 'barney', active: true },
    ])
  })

  it('passes value, index, and array to the predicate', () => {
    const array = ['a', 'b']
    const calls: Array<[string, number, string[]]> = []

    // MANUAL FIX: "Fix" TypeScript typing
    filter(array, (value: any, index: any, arr: any) => {
      calls.push([value, index, arr])
      return false
    })

    expect(calls).toEqual([
      ['a', 0, array],
      ['b', 1, array],
    ])
  })

  it('returns an empty array when no elements match', () => {
    expect(filter([1, 2, 3], () => false)).toEqual([])
  })

  it('returns all elements when all match', () => {
    expect(filter([1, 2, 3], () => true)).toEqual([1, 2, 3])
  })

  it('returns an empty array for an empty input array', () => {
    expect(filter([], () => true)).toEqual([])
  })

  it('returns an empty array for null input', () => {
    expect(filter(null as any, () => true)).toEqual([])
  })

  it('returns an empty array for undefined input', () => {
    expect(filter(undefined as any, () => true)).toEqual([])
  })

  it('does not mutate the original array', () => {
    const array = [1, 2, 3]

    // MANUAL FIX: TypeScript typing
    const result = filter(array, (n: number) => n > 1)

    expect(result).toEqual([2, 3])
    expect(array).toEqual([1, 2, 3])
  })
})