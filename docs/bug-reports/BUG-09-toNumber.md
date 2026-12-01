# BUG-09: toNumber - object without a prototype throws TypeError
- **Library version and/or commit hash:** `128f071` (otula/COMP.SE.200-2024-2025-1, library source unmodified)
- **Affected module:** `src/toNumber.js`
- **Related Scenario:** S3
- **Severity:** Low
- **Priority:** P3
- **Environment:** Bun v1.4.4, Windows 10 (local) and ubuntu-latest (GitHub Actions)
- **Report type:** error/bug
- **Status:** new

## Description and business impact
For an object created with `Object.create(null)`, `valueOf` is missing, so the code falls back to the template string `` `${other}` ``, which throws `TypeError: No default value`. Node's `querystring.parse()` returns prototype-less objects, for example, so a malformed mass-import row (S3) can crash validation instead of being rejected as `NaN`.

## How to reproduce
1. `import toNumber from './src/toNumber.js'`
2. Call `toNumber(Object.create(null))`

## Expected behaviour (JSDoc/Scenario/Store requirement)
`NaN`. JSDoc: `@param {*} value`, `@returns {number}`; any value converts to a number.

## Actual behaviour
Throws `TypeError`

## Failing tests
`tests/unit/toNumber.test.ts` > "object without a prototype does not throw"
