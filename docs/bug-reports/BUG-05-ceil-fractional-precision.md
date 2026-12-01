# BUG-05: ceil - non-integer precision returns NaN
- **Library version and/or commit hash:** `128f071` (otula/COMP.SE.200-2024-2025-1, library source unmodified)
- **Affected module:** `src/ceil.js`
- **Related Scenario:** S1, S2
- **Severity:** Low
- **Priority:** P3
- **Environment:** Bun v1.4.4, Windows 10 (local) and ubuntu-latest (GitHub Actions)
- **Report type:** error/bug
- **Status:** new

## Description and business impact
Precision is used as-is in the exponent string. A fractional precision gives an invalid number such as `'6.004e2.5'`, so the result is `NaN`. Precision usually comes from configuration (e.g. a currency's number of decimals), so this matters mainly if the value is computed or read from user/config data.

## How to reproduce
1. `import ceil from './src/ceil.js'`
2. Call `ceil(6.004, 2.5)`

## Expected behaviour (JSDoc/Scenario/Store requirement)
`6.01` (precision is a number of decimal places and should be truncated to an integer, the same way `chunk` treats its `size` argument).

## Actual behaviour
`NaN`

## Failing tests
`tests/unit/ceil.test.ts` > "non-integer precision is truncated"; `tests/ai/ceil.ai.test.ts` > "fractional precision is truncated to an integer"
