# BUG-06: ceil - negative zero loses its sign when precision is not 0
- **Library version and/or commit hash:** `128f071` (otula/COMP.SE.200-2024-2025-1, library source unmodified)
- **Affected module:** `src/ceil.js`
- **Related Scenario:** S1
- **Severity:** Low
- **Priority:** P3
- **Environment:** Bun v1.4.4, Windows 10 (local) and ubuntu-latest (GitHub Actions)
- **Report type:** error/bug
- **Status:** new

## Description and business impact
`ceil(-0)` returns `-0`, but `ceil(-0, 2)` returns `+0`, because the template string `` `${-0}` `` is `'0'`. This has practically no effect on prices, but the behaviour depends on the precision argument.

## How to reproduce
1. `import ceil from './src/ceil.js'`
2. `Object.is(ceil(-0, 2), -0)`

## Expected behaviour (JSDoc/Scenario/Store requirement)
`true` (same as with precision 0)

## Actual behaviour
`false` (the result is `+0`)

## Failing tests
`tests/unit/ceil.test.ts` > "negative zero keeps its sign at precision 2"
