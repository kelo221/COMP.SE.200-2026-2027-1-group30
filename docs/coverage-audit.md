# Manual branch-coverage audit and S1–S3 traceability

Draft appendix for the Part 2 report. Part 1 (Section 5) promised that branch coverage would be
"calculated by hand and peer reviewed … by identifying and listing outcomes and linking outcomes to test cases",
because Bun's LCOV output has line and function records (`LF`/`FNF`) but no branch records (`BRDA`).

> Drafted with AI assistance (ZCode) on 29.11.2026. Both group members must peer-review every row against the
> source and the tests before it goes into the report.

**How to read this:**
- A *branch outcome* is one result (true / false) of one decision in a public `src/` file.
- "Covered" means at least one test executes that outcome. Whether that test passes is shown separately, because
  failing tests (library defects) still execute the branch.
- `.internal/` is excluded from testing and reporting (assignment brief). `ceil`, `add` and `upperFirst` contain no decisions
  in their public file; all their logic is in `.internal/`. For those three, the audit lists the equivalence partitions
  of the documented public contract instead of branches.

Test file abbreviations: **U** = `tests/unit/<module>.test.ts`, **P** = `tests/planned/…`, **A** = `tests/ai/…`, **I** = `tests/isolated/…`.

## 1. Branch audit: modules with decisions in `src/`

### toNumber (`src/toNumber.js`), 10 decisions, 20/20 outcomes covered

| # | Decision (line) | True outcome: test | False outcome: test |
| --- | --- | --- | --- |
| B1 | `typeof value === 'number'` (45) | U "number input is returned as is" | U "numeric string is converted" |
| B2 | `isSymbol(value)` (48) | U "symbol primitive and boxed symbol become NaN" | U "null becomes 0" |
| B3 | `isObject(value)` (51) | U "object with numeric valueOf" | U "booleans become 1 and 0" |
| B4 | `typeof value.valueOf === 'function'` (52) | U "object with numeric valueOf" | U "object without a prototype … does not throw" ✗ BUG-09 |
| B5 | `isObject(other)` (53) | U "arrays are converted through their string form" | U "object with numeric valueOf" |
| B6 | `typeof value !== 'string'` (55) | U "null becomes 0" | U "two-decimal price string" |
| B7 | `value === 0` (56) | U "object whose valueOf returns -0 keeps the sign" (added after this audit) | U "booleans become 1 and 0" |
| B8 | `isBinary \|\| reIsOctal.test(value)` (60) | U "binary string", "octal string" | U "two-decimal price string" |
| B9 | `isBinary ? 2 : 8` (61) | U "binary string" | U "octal string" |
| B10 | `reIsBadHex.test(value)` (62) | U "signed hex string is bad hex" | U "unsigned hex string" |

### reduce (`src/reduce.js`), 2 decisions, 4/4 covered

| # | Decision (line) | True outcome: test | False outcome: test |
| --- | --- | --- | --- |
| B1 | `Array.isArray(collection)` (39) | U "cart total from line subtotals" | U "object values without accumulator", "null collection returns the accumulator" |
| B2 | `arguments.length < 3` (40) | U "without accumulator the first element is the initial value" | U "undefined passed explicitly as accumulator counts as given" |

### filter (`src/filter.js`), 3 decisions, 6/6 covered

| # | Decision (line) | True outcome: test | False outcome: test |
| --- | --- | --- | --- |
| B1 | `array == null` (27) | P TC-FILT-08, TC-FILT-09 ✗ BUG-01 | P TC-FILT-01 |
| B2 | `++index < length` (30), loop entered / not entered | P TC-FILT-01 | P TC-FILT-04 ✗ BUG-01 |
| B3 | `predicate(...)` truthy (32) | P TC-FILT-01, TC-FILT-07 (truthy `5`) | P TC-FILT-07 (`0`, `null`), TC-FILT-02 ✗ BUG-01 |

### isEmpty (`src/isEmpty.js`), 7 decisions, 21/21 outcomes and sub-conditions covered

| # | Decision (line) | Outcome: test |
| --- | --- | --- |
| B1 | `value == null` (46) | T: U "null is empty", "undefined (omitted field) is empty" · F: U "'abc' is not empty" |
| B2a | `isArrayLike(value)` (49) | T: U "empty and non-empty arrays" · F: U "empty payload object is empty" |
| B2b | `Array.isArray` (50) | U "empty and non-empty arrays" |
| B2c | `typeof value === 'string'` | U "'' (blank field) is empty" |
| B2d | `typeof value.splice === 'function'` | U "jQuery-like array-like with splice uses length" |
| B2e | `isBuffer(value)` | I "array-like reported as Buffer uses length". In ESM builds `isBuffer` is always `false`; Node `Buffer` objects are caught by B2f (U "typed arrays and buffers use length") |
| B2f | `isTypedArray(value)` | U "typed arrays and buffers use length" |
| B2g | `isArguments(value)` | U "arguments object uses length" |
| B2-none | array-like but none of b–g | U "plain array-like without splice is checked by own keys" |
| B3 | `!value.length` (52) | T: U "empty and non-empty arrays" (`[]`) · F: same test (`[undefined]`) |
| B4 | Map / Set tag (55) | T: U "Map and Set use size" · F: U "empty payload object is empty" |
| B5 | `!value.size` (56) | T / F: U "Map and Set use size" |
| B6 | `isPrototype(value)` (58) | T: U "empty prototype object is empty", "prototype object with own keys is not empty" · F: U "empty payload object is empty" |
| B7 | own key found in `for … in` (62) | T: U "{ 'a': 1 } is not empty" · F: U "inherited enumerable properties do not count" |

### chunk (`src/chunk.js`), 3 decisions, 6/6 covered

| # | Decision (line) | True outcome: test | False outcome: test |
| --- | --- | --- | --- |
| B1 | `array == null` (24) | U "null and undefined array return []" | U JSDoc example ✗ BUG-02 |
| B2 | `!length \|\| size < 1` (25) | U "empty array returns []" (`!length`), "size 0 returns []" / "negative size returns []" (`size < 1`) | U JSDoc example ✗ BUG-02 |
| B3 | `index < length` (32), one / several iterations | U "page size larger than result count gives one page" (1 iteration) | U "25 products with page size 10" (3 iterations) ✗ BUG-02 |

### defaultTo (`src/defaultTo.js`), 1 decision, 2/2 covered

| # | Decision (line) | True outcome: test | False outcome: test |
| --- | --- | --- | --- |
| B1 | `value == null` (20) | U "null returns the default", JSDoc `defaultTo(undefined, 10)` | U "0 is kept", "NaN returns the default" ✗ BUG-03 (NaN takes the false path; that is the defect) |

### words (`src/words.js`), 4 decisions, 8/8 covered

| # | Decision (line) | True outcome: test | False outcome: test |
| --- | --- | --- | --- |
| B1 | `pattern === undefined` (31) | U "simple product name" | U JSDoc example with `/[^, ]+/g` |
| B2 | `hasUnicodeWord(string)` (32) | U "Finnish letters stay inside words", "camelCase is split" | U "simple product name" |
| B3 | `result \|\| []`: no match (33) | U "empty string returns []" (ASCII path), "punctuation only returns []" (Unicode path) | U "simple product name" |
| B4 | `string.match(pattern) \|\| []` (35) | U "pattern with no matches returns []" | U "comma-separated contents list" |

`words()` without an argument (U "omitted string defaults…", ✗ BUG-08) throws before any of these outcomes.

## 2. Partition audit: modules whose logic is in `.internal/`

| Module | Partition (public contract) | Tests |
| --- | --- | --- |
| `ceil` | precision omitted / `undefined` / `null` → 0 | P TC-CEIL-03, TC-CEIL-12; U "undefined precision…" |
| | precision > 0 / < 0 | P TC-CEIL-01, TC-CEIL-04 |
| | precision beyond ±292 (clamped) | P TC-CEIL-11; U "negative precision is clamped" |
| | non-integer precision | U, A ✗ BUG-05 |
| | number: positive / negative / 0 / -0 | P TC-CEIL-01, 05, 06, 09; U "-0 at precision 2" ✗ BUG-06 |
| | number: NaN / ±Infinity | P TC-CEIL-08, TC-CEIL-14 ✗ BUG-04 |
| | number: numeric string / non-numeric string | P TC-CEIL-13; U "non-numeric string number gives NaN" |
| `add` | both args missing / one missing (each side) | U "missing arguments" (3 tests) |
| | number + number (incl. negative, 0, float, boundaries, NaN, ±Infinity) | U EP and BVA groups |
| | `null` operand | U "null is treated as 0" |
| | string operand(s) | U 3 tests ✗ BUG-07 |
| `upperFirst` | falsy input (`''`, `undefined`, `null`) | U "empty and missing input" (3 tests) |
| | ASCII first letter / already upper | U JSDoc examples |
| | non-ASCII first letter (ä, ö) | U "Finnish initial letter is upper-cased" |
| | astral / emoji first character | U "astral emoji at start is kept intact" |
| | non-letter first character (space, digit) | U "leading whitespace…", "leading digit…" |

**Result:** every decision outcome in the 7 modules with decisions in `src/` is executed by at least one test
(67/67 outcomes, counting the B2 sub-conditions of `isEmpty` individually). Every planned partition of `ceil`,
`add` and `upperFirst` has a test. The audit found one gap (toNumber B7), and a test was added for it.

## 3. S1–S3 requirement traceability

Library-level requirements come from the scenario flows in test plan Section 3.1. "Covered" = the requirement is
tested at unit level. "Partial" = only part of it can be tested with the library, or an attribute or rule is missing.
"Not covered" = needs the store's UI, REST API or third-party services, which are not available (test plan, Section 3.3).

| ID | Scen. | Requirement | Modules | Coverage | Result |
| --- | --- | --- | --- | --- | --- |
| R1 | S1 | Search and filter by name, category, price, contents, producer | filter | Partial: no test filters on `contents` | ✗ BUG-01 (empty results) |
| R2 | S1 | Readable fallback for blank optional fields | defaultTo | Covered | ✗ BUG-03 (NaN) |
| R3 | S1 | Split results into fixed-size pages, partial last page, empty result | chunk | Covered | ✗ BUG-02 |
| R4 | S1 | Parse and validate positive integer quantities | toNumber | Partial: parsing only; the "positive integer" rule is not a library function | pass |
| R5 | S1 | Cart line and total sums with two-decimal accuracy | add, reduce, ceil | Covered | ✗ BUG-07; risk O-1 |
| R6 | S1 | Checkout, payment, server re-validation, duplicate click | — | Not covered | — |
| R7 | S2 | Mandatory fields (name, price, producer) non-empty | isEmpty | Partial: whitespace-only and numbers are not handled (O-2) | pass |
| R8 | S2 | Price positive with at most two decimals | toNumber, ceil | Partial: `ceil(p, 2) === p` check only (TC-CEIL-02); positivity not a library function | ✗ BUG-04/05 (edge cases) |
| R9 | S2 | First word of each sentence starts upper-case | upperFirst | Partial: first character of a string only; splitting into sentences not in the library | pass |
| R10 | S2 | Description matches structural conventions | words | Partial: tokenisation only (O-4) | ✗ BUG-08 |
| R11 | S2 | Server-side schema and role checks (400 / 403) | — | Not covered | — |
| R12 | S3 | Validate batch rows and summarise accepted / rejected | reduce, filter | Covered | pass (reduce) |
| R13 | S3 | Normalise blank optional fields in imported rows | defaultTo | Covered | ✗ BUG-03 |
| R14 | S3 | Deduplicate entries within a batch | — | Not covered: no deduplication module among the 10 selected | — |
| R15 | S3 | Re-paginate after deletion without an empty trailing page | chunk | Covered | ✗ BUG-02 |
| R16 | S3 | Deleted product no longer in results | filter | Covered | pass (non-empty case) / ✗ BUG-01 (empty case) |
| R17 | S3 | Mass-import portal, REST DELETE, concurrent order vs. deletion | — | Not covered | — |

**Counts (17 requirements):** 7 covered (R2, R3, R5, R12, R13, R15, R16), 6 partially covered (R1, R4, R7, R8, R9, R10),
4 not covered (R6, R11, R14, R17). That is about 41 % fully and 76 % at least partially covered at unit level.

Intentionally untested: everything that needs the store's front end, REST back end, payment provider or import portal
(R6, R11, R17, see test plan Section 6.3), and deduplication (R14), because no selected module provides it.
