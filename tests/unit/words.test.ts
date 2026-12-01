import { describe, expect, test } from 'bun:test'
import words from '../../src/words.js'

// Oracle: JSDoc of src/words.js + S1 multi-word search / S2 description checks.

describe('words — unit tests: JSDoc examples', () => {
  test("words('fred, barney, & pebbles') => ['fred', 'barney', 'pebbles']", () => {
    expect(words('fred, barney, & pebbles')).toEqual(['fred', 'barney', 'pebbles'])
  })

  test("words('fred, barney, & pebbles', /[^, ]+/g) => ['fred', 'barney', '&', 'pebbles']", () => {
    expect(words('fred, barney, & pebbles', /[^, ]+/g)).toEqual(['fred', 'barney', '&', 'pebbles'])
  })
})

describe('words — unit tests: ASCII and Unicode text (S1/S2)', () => {
  test('simple product name', () => {
    expect(words('Oat Milk')).toEqual(['Oat', 'Milk'])
  })

  test('sentence punctuation is dropped', () => {
    expect(words('Fresh bread. Baked daily!')).toEqual(['Fresh', 'bread', 'Baked', 'daily'])
  })

  test('Finnish letters (ä, ö) stay inside words', () => {
    expect(words('Ruisleipä on hyvää')).toEqual(['Ruisleipä', 'on', 'hyvää'])  })

  test('camelCase is split into words', () => {
    expect(words('fredBarney')).toEqual(['fred', 'Barney'])
  })

  test('numbers glued to units are split (1L -> 1, L)', () => {
    // Documents tokenizer behaviour; search for "1L" must take this into account.
    expect(words('Oat Milk 1L')).toEqual(['Oat', 'Milk', '1', 'L'])
  })})

describe('words — unit tests: empty and invalid input (BVA / negative)', () => {
  test('empty string returns []', () => {
    expect(words('')).toEqual([])
  })

  test('punctuation only returns []', () => {
    expect(words('!!! ,,, ...')).toEqual([])
  })

  test('omitted string defaults to "" and returns []', () => {
    // JSDoc: @param {string} [string=''] — the argument is optional.
    expect((words as (s?: string) => string[])()).toEqual([])
  })
})

describe('words — unit tests: custom pattern', () => {
  test('string pattern', () => {
    expect(words('a-b-c', '-' as unknown as RegExp)).toEqual(['-'])
  })

  test('pattern with no matches returns []', () => {
    expect(words('abc', /\d+/g)).toEqual([])
  })

  test('comma-separated contents list', () => {
    expect(words('oats, water, salt', /[^,\s]+/g)).toEqual(['oats', 'water', 'salt'])
  })
})
