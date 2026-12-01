# AI-generated test suites: generation record

Raw material for the report section comparing self-designed and AI-generated suites. This file records
how the suites were made and the measured results only; the comparison and reflection are for the students to write.

## Tool and date

| | |
| --- | --- |
| Tool | ZCode (agentic coding assistant), model id `5f3d9e58-39df-4596-83ce-771903945db3/claude-opus-5-5` |
| Date | 29.11.2026 |
| Output | `tests/ai/ceil.ai.test.ts`, `tests/ai/filter.ai.test.ts` (committed as generated; no assertion was edited afterwards) |
| Requested by | Ville Kumpulainen |

## Prompt (P1, same template for both functions)

`<name>` was replaced with `ceil` / `filter`, and the full content of `src/<name>.js` was pasted after the prompt.

```text
You are a software test engineer. Write a complete unit test suite for the following JavaScript
function using Bun's test runner (import { describe, test, expect, jest } from 'bun:test') in TypeScript.
The function is part of a utility library used by a food e-commerce web store (product search and
filtering, shopping cart totals rounded to two decimals, producer product forms).
Import it as: import <name> from '../../src/<name>.js'
Cover normal cases, boundary values, invalid inputs and type coercion. Base the expected values on the
JSDoc documentation. Put all tests inside one describe block named '<name> — AI-generated suite (ZCode)'.
Output only the test file.

<source code of src/<name>.js>
```

Only the public file was given, not `.internal/createRound.js`. For `ceil`, the model saw only
`createRound('ceil')` and the JSDoc.

## Important limitation: the generation was not independent

The suites were generated in the same session in which the model had already read the Part 1 test plan
(including the TC-CEIL / TC-FILT tables), the source of all 10 modules and the `.internal/` helpers, and had
run probe scripts against the library. So the AI output may be influenced by knowledge of the pre-planned cases
and of the actual behaviour. For a clean comparison, repeat prompt P1 in a fresh session
(e.g. M365 Copilot Chat) and compare that output as well.

## Measured results (bun 1.4.4, commit of this branch)

| Suite | Tests | `expect()` calls | Failing tests | Line / function coverage of the module |
| --- | ---: | ---: | ---: | --- |
| `tests/planned/ceil.planned.test.ts` (TC-CEIL-01…14) | 14 | 15 | 1 | 100 % / 100 % |
| `tests/ai/ceil.ai.test.ts` | 43 | 50 | 3 | 100 % / 100 % |
| `tests/planned/filter.planned.test.ts` (TC-FILT-01…14) | 14 | 25 | 5 | 100 % / 100 % |
| `tests/ai/filter.ai.test.ts` | 30 | 31 | 5 | 100 % / 100 % |

`test.each` rows count as separate tests.

### Defects detected by each suite

| Defect (see `docs/bug-reports/`) | Pre-planned | AI-generated |
| --- | --- | --- |
| BUG-01 `filter` returns `[[]]` instead of `[]` when nothing matches | yes (TC-FILT-02, 04, 05, 08, 09) | yes (5 tests) |
| BUG-04 `ceil(±Infinity, precision≠0)` returns `NaN` | yes (TC-CEIL-14) | yes (2 tests) |
| BUG-05 `ceil` with fractional precision returns `NaN` | no | yes (1 test) |
| BUG-06 `ceil(-0, 2)` loses the sign | no (TC-CEIL-09 uses precision 0) | no |

### Observations for the comparison (facts only)

- Every failing AI test fails because of a library defect. None fails because of a wrong expected value.
- All pre-planned expected values were confirmed by JSDoc or the store rules; no test case had to be changed.
- The AI `ceil` suite repeats the JSDoc examples, then adds many table-driven (`test.each`) value checks.
  The pre-planned suite has one test per partition or boundary, each with a stated purpose.
- The AI `filter` suite used its own fixture (`catalogue`, 5 products) and did not reuse the shared plan fixture.
  It added cases the plan does not have: duplicates, array-like objects, object-reference preservation, an identity predicate.
  It has no sparse-array case and no Nordic-character case (TC-FILT-11, 12).
- Neither AI suite links tests to scenarios S1–S3 or names test IDs. Traceability back to the plan has to be added by hand.
- Effort: the AI suites took one prompt each and a single test run. The pre-planned suites were already designed in Part 1,
  so implementing them was mostly a direct translation of the tables.
