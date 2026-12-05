# AI-generated test suites: generation record

Raw material for the report section comparing self-designed and AI-generated suites. This file records how the suites were made and the measured results only; the comparison and reflection are for the students to write.

# Refreshed AI-generated test suites

## Tool and date
| | |
| --- | --- |
| Tool | M365 Copilot (TUNI) |
| Date | 5.12.2026 |
| Output | `tests/ai/ceil.ai.test.ts`, `tests/ai/filter.ai.test.ts` (committed with TypeScript typing fixes for successful compilation) |
| Requested by | Roni Lehto |

## Prompt A: `ceil.ai.test.ts`

```
Here is the "ceil" function of an e-commerce store context.
This lives inside a previously created (and possibly unfinished)
utility library that our group is currently testing, for figuring
out if it is possible to use in the new store site.

Create a bun:test compatible unit test case with TypeScript that
tests EP/BVA edge cases, invalid inputs, expected values based on JSDoc.
Create one "describe" block (i.e. "ceil – AI generated suite
(M365 Copilot, context-rich)").

[*** contents of ceil.js ***]
```


## Prompt B: `filter.ai.test.ts`

```
Create a bun:test TypeScript unit test suite for the following method.

Use import filter from '../../src/filter.js', and
describe('filter — AI-generated suite (M365 Copilot, minimal', ...).

[*** contents of filter.js ***]
```

## Independence of prompts
The prompts were given to two separate chat instances of M365 Copilot, thus, they were independent. Furthermore, no additional context (other than the prompts) of the test plan, internal files or previous prompts were given to the LLM.

## Manual fixes
In **Prompt A**, the only manual fix for successful compilation was updating the module import path, which was missing from the original prompt.

In **Prompt B** minor manual fixes to TypeScript typings were done for successful compilation, but no functional changes to the actual tests had to be made.

## Found issues

### `ceil.ai.test.ts`

**Failed tests pointing to previously found errors:**
- **BUG-06**: ceil - negative zero loses its sign when precision is not 0
  - Ceiling `-Number.EPSILON` produced `-0`, expected `0`

**Failed tests not pointing to any previously created reports:**
- Test `handles invalid precision inputs consistently`
  - Ceiling with a non-numeric `precision` was expected to be `NaN`, but it was not (`ceil` defaults the precision to `0` when)
  - Related to **BUG-05** but not directly equal
  - **Possible hallucination/erroneous test case:** The JSDoc comment specifies that `precision` should be a number, and it seems to default to `0` when it's invalid. Giving further prompts or context to the LLM could resolve this.

**Found errors that were not covered by the tests:**
- **BUG-04**: Ceiling Infinity and -Infinity
  - Test suite did not contain any Infinity values
- **BUG-05**: Non-integer precisions
  - Test suite covered passing an invalid string value as the precision argument, which lead to debatably an erroneous test
  - Test suite covered passing `undefined` and `null` as the precision argument but no fractional or otherwise invalid number-like values

### `filter.ai.test.ts`
**Failed tests pointing to previously found errors:**
- **BUG-01**: Filter returns array of empty array instead of empty array
  - Test suite expected `[]` when no matching results should emerge or when nullish input is passed, thus it found `[[]]` being returned

**Failed tests not pointing to any previously created reports:**

*None*

**Found errors that were not covered by the tests:**

*None*


## Remarks and notes

- More context should be included when prompting AI-generated test cases
- Differences between available LLMs may result in better or worse results: M365 Copilot is a general-purpose LLM, while other LLMs may be trained on more suitable materials
- The two fully AI-generated tests found *some* of the already found issues, but **did not cover all edge cases**.
- In the AI test suite of `ceil`, it could be debated that the failed test on an invalid precision (with a string value) is intended behavior, since passing `'abc'` resulted in the precision being `0`, which was revealed in manual testing
- Manual fixes were required for TypeScript typing errors

---

# Original AI-generated test suites

Here are the details of previously created AI-generated test suites, later replaced with contextless prompts on M365 Copilot.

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
