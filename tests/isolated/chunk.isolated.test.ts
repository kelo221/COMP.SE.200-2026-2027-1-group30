import { beforeEach, describe, expect, jest, mock, test } from 'bun:test'

// Isolated unit tests: chunk.js with its src/ dependencies (slice.js, toInteger.js) replaced by test doubles.
// The functions in src/ cannot be assumed to work (assignment brief), so a failure here points at chunk itself.
// Run separately (`bun run test:isolated`) because mock.module() replaces modules for the whole process.

const sliceStub = jest.fn((array: unknown[], start: number, end: number) => array.slice(start, end))
const toIntegerStub = jest.fn((value: unknown) => Math.trunc(Number(value)) || 0)

mock.module('../../src/slice.js', () => ({ default: sliceStub }))
mock.module('../../src/toInteger.js', () => ({ default: toIntegerStub }))

const { default: chunk } = await import('../../src/chunk.js')

describe('chunk — isolated unit tests (slice and toInteger stubbed)', () => {
  beforeEach(() => {
    sliceStub.mockClear()
    toIntegerStub.mockClear()
  })

  test('size is normalised through toInteger', () => {
    chunk([1, 2, 3], 2)
    expect(toIntegerStub).toHaveBeenCalledWith(2)
  })

  test('default size 1 is passed to toInteger when size is omitted', () => {
    chunk([1, 2])
    expect(toIntegerStub).toHaveBeenCalledWith(1)
  })

  test('slice is requested for consecutive windows [0,2) and [2,4)', () => {
    const arr = ['a', 'b', 'c', 'd']
    chunk(arr, 2)
    expect(sliceStub.mock.calls).toEqual([
      [arr, 0, 2],
      [arr, 2, 4],
    ])
  })

  test('each slice result is stored as its own chunk', () => {
    // With a correct slice, the result must contain every window in order.
    expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']])
  })

  test('last partial window is requested past the end and stored as the final chunk', () => {
    const arr = ['a', 'b', 'c', 'd']
    const result = chunk(arr, 3)
    expect(sliceStub.mock.calls).toEqual([
      [arr, 0, 3],
      [arr, 3, 6],
    ])
    expect(result).toEqual([['a', 'b', 'c'], ['d']])
  })

  test('toInteger returning 0 short-circuits without calling slice', () => {
    toIntegerStub.mockImplementationOnce(() => 0)
    expect(chunk([1, 2], 0.4)).toEqual([])
    expect(sliceStub).not.toHaveBeenCalled()
  })

  test('negative toInteger result is clamped to 0', () => {
    toIntegerStub.mockImplementationOnce(() => -3)
    expect(chunk([1, 2], -3)).toEqual([])
    expect(sliceStub).not.toHaveBeenCalled()
  })

  test('null array never reaches slice', () => {
    expect(chunk(null as unknown as unknown[], 2)).toEqual([])
    expect(sliceStub).not.toHaveBeenCalled()
  })
})
