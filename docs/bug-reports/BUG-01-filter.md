# BUG-01: filter - returns [[]] instead of [] when no element matches
- **Library version and/or commit hash:** `128f071` (otula/COMP.SE.200-2024-2025-1, library source unmodified)
- **Affected module:** `src/filter.js`
- **Related Scenario:** S1, S3
- **Severity:** High
- **Priority:** P1
- **Environment:** Bun v1.4.4, Windows 10 (local) and ubuntu-latest (GitHub Actions)
- **Report type:** error/bug
- **Status:** new

## Description and business impact
The result array is initialised as `[[]]` (src/filter.js:28) instead of `[]`. When the predicate matches nothing, or the input is empty, `null` or `undefined`, the function returns an array containing one empty array. In the store, a search with no hits (S1) or a catalogue that became empty after a deletion (S3) has `length === 1`, so the UI renders a phantom result instead of the "no results" state, and code that reads `result[0].name` crashes. When at least one element matches, index 0 is overwritten and the result is correct, which hides the bug in happy-path testing.

## How to reproduce
1. `import filter from './src/filter.js'`
2. Call `filter([1, 2], () => false)`
3. Call `filter([], () => true)` and `filter(null, () => true)`

## Expected behaviour (JSDoc/Scenario/Store requirement)
`[]` in all three cases. JSDoc: "returning an array of all elements `predicate` returns truthy for". Store rule S1: an empty search shows an empty result list.

## Actual behaviour
`[[]]` in all three cases (`length === 1`).

## Failing tests
TC-FILT-02, TC-FILT-04, TC-FILT-05, TC-FILT-08, TC-FILT-09 (`tests/planned/filter.planned.test.ts`); 5 tests in `tests/ai/filter.ai.test.ts`; 2 tests in `tests/unit/filter.test.ts`
