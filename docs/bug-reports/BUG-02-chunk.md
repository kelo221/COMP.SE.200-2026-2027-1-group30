# BUG-02: chunk - every chunk overwrites the first one; pagination returns only the last page
- **Library version and/or commit hash:** `128f071` (otula/COMP.SE.200-2024-2025-1, library source unmodified)
- **Affected module:** `src/chunk.js`
- **Related Scenario:** S1, S3
- **Severity:** Critical
- **Priority:** P0
- **Environment:** Bun v1.4.4, Windows 10 (local) and ubuntu-latest (GitHub Actions)
- **Report type:** error/bug
- **Status:** new

## Description and business impact
In the loop `result[resIndex] = slice(array, index, (index += size))` (src/chunk.js:33), `resIndex` is never incremented. Each new chunk overwrites `result[0]`, and the other slots stay empty (`undefined`). Paginating search results (S1) shows only the last page as page 1, the other pages are empty, and products are lost. Re-paginating after a deletion (S3) shows the same problem. Pagination with more than one page cannot work at all.

## How to reproduce
1. `import chunk from './src/chunk.js'`
2. Call `chunk(['a', 'b', 'c', 'd'], 2)`
3. Call `chunk(['a', 'b', 'c', 'd'], 3)`

## Expected behaviour (JSDoc/Scenario/Store requirement)
`[['a', 'b'], ['c', 'd']]` and `[['a', 'b', 'c'], ['d']]` (the JSDoc examples).

## Actual behaviour
`[['c', 'd'], <empty>]` and `[['d'], <empty>]`.

## Failing tests
9 tests in `tests/unit/chunk.test.ts` (JSDoc examples, S1 pagination, S3 re-pagination); 2 tests in `tests/isolated/chunk.isolated.test.ts`. With `slice` and `toInteger` stubbed, slice is still called with the correct windows, so the defect is in chunk itself.
