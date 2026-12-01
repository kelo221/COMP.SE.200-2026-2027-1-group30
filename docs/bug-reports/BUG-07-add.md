# BUG-07: add - numeric strings are concatenated instead of added
- **Library version and/or commit hash:** `128f071` (otula/COMP.SE.200-2024-2025-1, library source unmodified)
- **Affected module:** `src/add.js`
- **Related Scenario:** S1, S2
- **Severity:** High
- **Priority:** P1
- **Environment:** Bun v1.4.4, Windows 10 (local) and ubuntu-latest (GitHub Actions)
- **Report type:** design error / JSDoc conflict
- **Status:** new

## Description and business impact
If either argument is a string, both are converted to strings and joined with `+`. Form fields and some JSON APIs deliver prices and quantities as strings, so a cart total such as `add('2.49', '1.00')` becomes `'2.491.00'` instead of `3.49`. The JSDoc promises `@returns {number}`. The defect never shows up when only numbers are used, which makes it easy to miss.

## How to reproduce
1. `import add from './src/add.js'`
2. Call `add('6', '4')` and `add(6, '4')`

## Expected behaviour (JSDoc/Scenario/Store requirement)
`10` (a number). JSDoc: "Adds two numbers", `@returns {number} Returns the total`.

## Actual behaviour
`'64'` (a string) in both cases

## Failing tests
2 tests in `tests/unit/add.test.ts` > "string inputs from forms"
