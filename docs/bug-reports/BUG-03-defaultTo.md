# BUG-03: defaultTo - NaN does not return the default value
- **Library version and/or commit hash:** `128f071` (otula/COMP.SE.200-2024-2025-1, library source unmodified)
- **Affected module:** `src/defaultTo.js`
- **Related Scenario:** S1, S2, S3
- **Severity:** Medium
- **Priority:** P2
- **Environment:** Bun v1.4.4, Windows 10 (local) and ubuntu-latest (GitHub Actions)
- **Report type:** JSDoc conflict
- **Status:** new

## Description and business impact
The JSDoc says the default is returned when the value is `NaN`, `null` or `undefined`, but the implementation only checks `value == null` (src/defaultTo.js:20). A price or quantity that failed to parse (`toNumber('abc')` gives `NaN`) is passed through instead of being replaced with the fallback, so `NaN` can reach cart calculations or show up as "NaN €" in the UI.

## How to reproduce
1. `import defaultTo from './src/defaultTo.js'`
2. Call `defaultTo(NaN, 0)`

## Expected behaviour (JSDoc/Scenario/Store requirement)
`0`. JSDoc: "The `defaultValue` is returned if `value` is `NaN`, `null`, or `undefined`."

## Actual behaviour
`NaN`

## Failing tests
`tests/unit/defaultTo.test.ts` > "NaN returns the default (e.g. unparsable price)"
