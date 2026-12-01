# Student template

[![CI](https://github.com/kelo221/COMP.SE.200-2026-2027-1-group30/actions/workflows/ci.yml/badge.svg)](https://github.com/kelo221/COMP.SE.200-2026-2027-1-group30/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/kelo221/COMP.SE.200-2026-2027-1-group30/badge.svg?branch=main)](https://coveralls.io/github/kelo221/COMP.SE.200-2026-2027-1-group30?branch=main)

## Purpose of this repository

This is a project template for students participating in Software Testing course
at Tampere University.

The repository only contains the source code that is under testing, `package.json` skeleton
and LICENSE file.

Source code folder contains a separate license file that must **NOT** be removed under any circumstances!
Removing this license file directly violates terms and conditions of the software under testing.
Individuals who remove or modify the license file will also carry the consequences.

## Unit tests (COMP.SE.200 CI assignment, Part 2)

Library source in `src/` is not modified. Tests are written in TypeScript for Bun's Jest-compatible
runner (`bun:test`). Coverage is reported only for the 10 modules selected in the test plan;
`src/.internal/` and modules pulled in only transitively are excluded in `bunfig.toml`.

| Folder | Suite |
| --- | --- |
| `tests/unit/` | Unit tests for the 10 selected modules, run against their real `src/` dependencies |
| `tests/planned/` | Test cases TC-CEIL-01…14 and TC-FILT-01…14, implemented exactly as designed in the Part 1 test plan |
| `tests/ai/` | AI-generated suites for `ceil` and `filter` (prompt and review notes in `docs/ai-test-generation.md`) |
| `tests/isolated/` | Isolated tests: `src/` dependencies of `chunk`, `toNumber` and `isEmpty` replaced with `mock.module()` stubs |
| `tests/fixtures/` | Shared product / cart fixtures for scenarios S1–S3 |

Some tests fail on purpose: they expose defects in the library (see `docs/bug-reports/`).
The CI run is therefore red until the library is fixed.

### Running locally

Requirements: [Bun](https://bun.com/docs/installation) 1.4.x and Git.

```bash
git clone https://github.com/kelo221/COMP.SE.200-2026-2027-1-group30.git
cd COMP.SE.200-2026-2027-1-group30
bun install

bun run test            # unit + pre-planned + AI suites, console coverage table, coverage/lcov.info
bun run test:isolated   # isolated (mocked) suites, coverage in coverage-isolated/
bun run test:ci         # same as `test`, plus JUnit XML in report.xml
bun run typecheck       # tsc --noEmit over the test code
```

> **Do not run bare `bun test`.** It discovers `tests/isolated/` too and runs everything in one process, where the
> `mock.module()` stubs of the isolated suites replace `src/` modules for the other suites and change their results.
> Always use `bun run test` and `bun run test:isolated`.

Run a single file or test by name: `bun test tests/unit/chunk.test.ts`, `bun test -t "TC-FILT-02"`.

The HTML coverage view is not built in. To browse `coverage/lcov.info`, use e.g. `genhtml coverage/lcov.info -o coverage/html`
(lcov package) or the Coveralls page.

> **Windows note:** Bun 1.4 cannot write `bun.lock` or `coverage/lcov.info` on ReFS volumes (e.g. a Windows Dev Drive):
> `ENOTSUP ... (NtSetInformationFile)`. Tests still run and print the coverage table. To get the LCOV file, clone the
> repository onto an NTFS drive.

### CI pipeline

`.github/workflows/ci.yml` runs on every push and pull request (ubuntu-latest):

1. check out the repository and install Bun 1.4.4 (`oven-sh/setup-bun@v2`)
2. `bun install --frozen-lockfile`, so the dependency versions match `bun.lock`
3. type-check the test code
4. run the main suites with coverage and a JUnit report, then the isolated suites in a separate process
5. upload `report.xml`, `report-isolated.xml` and `coverage/` as the `test-reports` artifact
6. send `coverage/lcov.info` to Coveralls (`coverallsapp/github-action@v2`, authenticated with the built-in `GITHUB_TOKEN`)

Steps after the main test run use `!cancelled()`, so reports and coverage are published even when tests fail.
The isolated run needs a successful install, and the Coveralls upload runs only if `coverage/lcov.info` exists.
