# BUG-08: words - calling without a string throws TypeError instead of returning []
- **Library version and/or commit hash:** `128f071` (otula/COMP.SE.200-2024-2025-1, library source unmodified)
- **Affected module:** `src/words.js`
- **Related Scenario:** S1, S2
- **Severity:** Medium
- **Priority:** P2
- **Environment:** Bun v1.4.4, Windows 10 (local) and ubuntu-latest (GitHub Actions)
- **Report type:** JSDoc conflict
- **Status:** new

## Description and business impact
The JSDoc declares the parameter as optional with a default (`[string='']`), but no default is applied. `words()` and `words(undefined)` fail inside `asciiWords` with `TypeError: undefined is not an object (evaluating 'string.match')`. A product with no description (an optional field in S2) crashes the description check or the search tokenizer.

## How to reproduce
1. `import words from './src/words.js'`
2. Call `words()` (or `words(undefined)`)

## Expected behaviour (JSDoc/Scenario/Store requirement)
`[]`, the same as `words('')`

## Actual behaviour
Throws `TypeError`

## Failing tests
`tests/unit/words.test.ts` > `omitted string defaults to "" and returns []`
