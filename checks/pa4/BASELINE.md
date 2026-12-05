# PA4 Step 0 baseline — 2026-12-03

This is the Step 0 preflight baseline for the PA4-affecting fixes. No commit was
made. The working tree remains available for review.

## Repository state

- `HEAD` and `origin/main` are both `671c11c1eb4fcacbd224bf0093d32f6727ff1f0c`.
- No fast-forward, reset or branch change was performed. The three commits named
  in `plan.md` are already in local history (`37a7649`, `b1c99a3`, and the merge
  at `671c11c`).
- `mock/submission.mjs` is tracked. No `live-contract-verify.*` duplicates were
  found.
- `checks/pa3/static-contract-check.mjs` did not exist in any checked branch.
  It was recreated at `checks/pa4/static-contract-check.mjs` as a local static
  parser, not as the grader's checker.

## Static contract baseline

`node checks/pa4/static-contract-check.mjs --repo .` reports:

- 9 contract files.
- 27 indexed endpoints.
- 88 executable request/answer pairs.
- 0 missing endpoint examples.
- 0 examples outside the README index.
- 0 unknown token names.
- 0 malformed JSON answers.
- 0 request-body ellipses.
- 0 unknown error codes.
- PASS.

Evidence: `static-contract-baseline.txt` and `static-contract-baseline.json`.
Ten headings are explicitly labelled non-executable and are listed in the
output; they are informational for Step 1, not failures.

## Live mock contract baseline

A fresh mock was started on port 3002 and the supplied checker was run with:

```text
node contract-check.mjs --repo . --base http://localhost:3002
```

Result: 88/88 examples answered as written, 0 FAIL lines. The checker printed
value-only notes, which the default checker does not treat as failures.
Port 3001 was already held by an existing `node mock/server.mjs` process
(PID 5188), so the fresh baseline used 3002.

Evidence: `contract-check-baseline.txt`, `contract-check-baseline.json`,
`mock-run-3002.log`, `mock-run-3002.err.log` (empty).

This matches the existing PA3 evidence in `checks/pa3/FULL-CHECK.md`.

## Client build baseline

From `client/`:

```text
npm.cmd ci      -> 23 packages, 0 vulnerabilities
npm.cmd run build -> success
```

The build produced `dist/index.html`, `dist/assets/index-B95yXmlJ.css` and
`dist/assets/index-C5TjvAZI.js` with the existing React Router `use client`
module-directive warnings. The tracked `client/dist/` files changed as a result
of the build and are intentionally left uncommitted for review.

Evidence: `client-build-baseline.txt`.

## Environment notes

- Node `v24.21.0`; npm `11.19.0` (npm was invoked as `npm.cmd` because the
  PowerShell execution policy blocks `npm.ps1`).
- PostgreSQL 17 and Docker are not installed locally. WSL is available and is
  the agreed future path for the server database; no database work was done in
  Step 0.
- The existing port 3001 mock process was not stopped or modified.

## Files created in this step

- `checks/pa4/static-contract-check.mjs`
- `checks/pa4/static-contract-baseline.txt`
- `checks/pa4/static-contract-baseline.json`
- `checks/pa4/contract-check-baseline.txt`
- `checks/pa4/contract-check-baseline.json`
- `checks/pa4/client-build-baseline.txt`
- `checks/pa4/mock-run-3002.log`
- `checks/pa4/mock-run-3002.err.log`
- `checks/pa4/git-status-baseline.txt`
- `checks/pa4/git-log-baseline.txt`
- `checks/pa4/versions-baseline.txt`
