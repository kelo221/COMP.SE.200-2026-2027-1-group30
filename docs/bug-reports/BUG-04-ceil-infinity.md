# BUG-04: ceil - Infinity and -Infinity become NaN when precision is not 0
- **Library version and/or commit hash:** `128f071` (otula/COMP.SE.200-2024-2025-1, library source unmodified)
- **Affected module:** `src/ceil.js`
- **Related Scenario:** S1, S2
- **Severity:** Low
- **Priority:** P2
- **Environment:** Bun v1.4.4, Windows 10 (local) and ubuntu-latest (GitHub Actions)
- **Report type:** error/bug
- **Status:** new

## Description and business impact
With a non-zero precision, ceil shifts the number using exponent strings (`` `${number}e` ``). For `Infinity`, the result is the string `'Infinitye2'`, which `Math.ceil` turns into `NaN`. Non-finite values are rare in prices, but a division by zero upstream would turn into `NaN` instead of `Infinity`, which hides where the error came from. With the default precision 0, `ceil(Infinity)` correctly returns `Infinity`, so the behaviour is inconsistent.

## How to reproduce
1. `import ceil from './src/ceil.js'`
2. Call `ceil(Infinity, 2)` and `ceil(-Infinity, 2)`

## Expected behaviour (JSDoc/Scenario/Store requirement)
`Infinity` and `-Infinity` (rounding up a non-finite number leaves it unchanged; consistent with `ceil(Infinity) === Infinity`).

## Actual behaviour
`NaN` and `NaN`

## Failing tests
TC-CEIL-14 (`tests/planned/ceil.planned.test.ts`); `tests/ai/ceil.ai.test.ts` (2 tests); `tests/unit/ceil.test.ts` (2 tests)
