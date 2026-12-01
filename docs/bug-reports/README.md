# Bug reports

Defects found by the unit tests at library commit `128f071`. Each file follows the template in Part 1 test plan, Appendix C.3.
Defects are reported against the public `src/` modules only; `.internal/` is excluded from testing and reporting
(assignment brief) and assumed to work.
They are drafts, ready to be filed as GitHub Issues (label lifecycle: `new` → `confirmed` → `fixed` → `closed` / `deferred`).

| ID | Module | Summary | Severity | Priority | Scenarios |
| --- | --- | --- | --- | --- | --- |
| [BUG-01](BUG-01-filter.md) | `src/filter.js` | returns [[]] instead of [] when no element matches | High | P1 | S1, S3 |
| [BUG-02](BUG-02-chunk.md) | `src/chunk.js` | every chunk overwrites the first one; pagination returns only the last page | Critical | P0 | S1, S3 |
| [BUG-03](BUG-03-defaultTo.md) | `src/defaultTo.js` | NaN does not return the default value | Medium | P2 | S1, S2, S3 |
| [BUG-04](BUG-04-ceil-infinity.md) | `src/ceil.js` | Infinity and -Infinity become NaN when precision is not 0 | Low | P2 | S1, S2 |
| [BUG-05](BUG-05-ceil-fractional-precision.md) | `src/ceil.js` | non-integer precision returns NaN | Low | P3 | S1, S2 |
| [BUG-06](BUG-06-ceil-negative-zero.md) | `src/ceil.js` | negative zero loses its sign when precision is not 0 | Low | P3 | S1 |
| [BUG-07](BUG-07-add.md) | `src/add.js` | numeric strings are concatenated instead of added | High | P1 | S1, S2 |
| [BUG-08](BUG-08-words.md) | `src/words.js` | calling without a string throws TypeError instead of returning [] | Medium | P2 | S1, S2 |
| [BUG-09](BUG-09-toNumber.md) | `src/toNumber.js` | object without a prototype throws TypeError | Low | P3 | S3 |

## Observations (not defects, but risks for the store)

These behaviours match the JSDoc, but the store should not rely on them without extra handling.

| ID | Module | Observation | Test |
| --- | --- | --- | --- |
| O-1 | `ceil` + `add` | `ceil(add(0.1, 0.2), 2)` is `0.31`, because the float sum is `0.30000000000000004` and rounding up is correct. Cart totals must not be rounded with `ceil` directly after float addition (use integer cents or round half-up). | `tests/unit/ceil.test.ts` |
| O-2 | `isEmpty` | Whitespace-only strings are not empty, and every number (including valid prices such as `4.99`) is "empty". `isEmpty` alone cannot validate mandatory fields: trim strings first and validate numbers separately. | `tests/unit/isEmpty.test.ts` |
| O-3 | `toNumber` | A decimal comma (`'4,99'`, common in Finnish input) and a currency sign (`'4.99 €'`) give `NaN`. The UI must normalise input before conversion. | `tests/unit/toNumber.test.ts` |
| O-4 | `words` | Numbers glued to units are split (`'1L'` → `['1', 'L']`), which affects search token matching. | `tests/unit/words.test.ts` |
