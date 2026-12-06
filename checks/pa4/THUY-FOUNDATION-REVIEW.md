# Thuý foundation — review and decision checkpoint

Date: December 6, 2026 (Asia/Saigon). Scope: P00–P05 invocation, completed review slice only. No backend implementation or live Express PASS is claimed.

## Current result and decision gate

P00 preservation/baseline review is complete. P01 library/storage choices are approved, but disposable database access and test feasibility remain unresolved. P02 foundation-facing contract/seed review and static checks have been performed; domain behavior still requires later HTTP tests. P03–P05 have not started.

The invoked prompt section 3 requires an accessible disposable PostgreSQL 17 database and a decision checkpoint. Section 7 says: **"Stop before implementing that unit until I explicitly request/perform its test commit."** No tests or implementation were written and no missing-import/connection failure is claimed as meaningful RED. No pre-task foundation commit exists; it must not be reconstructed later.

## Preserved work and history

- Entry HEAD: `5b47257` (docs update). Existing contract revision: `a8ca970`; schema/seed specification: `a01fba3`. These are real existing documentation commits, not reviewed foundation test commits.
- The index had no staged changes. Existing unstaged/untracked work includes the archive move and old-path deletions, root rules/log/brief/assessment/navigation edits, assignment sources, preparation evidence and planning prompts. No reset, move, staging or commit was performed.
- The only existing docs/api diff is README's archived-evidence link and its dated Changes entry. Resource 01–08 files and mock/client/test/checker source have no tracked diff.
- `server/` is absent. BACKEND is a PostgreSQL design/seed specification; mock is the PA3 reference. Old live mock results cannot establish PA4 behavior.
- Recomputed SHA-256 against archive/pa3/preservation-manifest.json: **45 files, zero mismatches**. Historical contents and the retained client/dist are preserved.
- The user-directed PA4-only root AI log remains a disclosed difference from the rubric's instruction to retain earlier entries above PA4.

This task's reviewable file group:

1. `BACKEND.md` — append approved decisions and the unresolved prerequisite.
2. `brief.md` — append actual invocation/clarifications and a labelled polished interpretation.
3. `AI-LOG.md` — append one actual task entry in the existing fields.
4. `checks/pa4/THUY-FOUNDATION-REVIEW.md` — this checkpoint.
5. `checks/pa4/thuy-foundation-review-static.json` — fresh static results.

The first three paths already include earlier work; a future commit must review hunks, not assume the entire paths belong to this task. Earlier archive/planning work remains a separate review group. Do not use git add .; no commit is authorized.

## Approved choices and proposed layout

The user explicitly approved pg, Node crypto.scrypt, jsonwebtoken, node:test/assert/fetch, manual validation and local UPLOAD_DIR seed storage. Express/JavaScript ESM/PostgreSQL 17 are already specified. No package was installed. Versions and the lockfile will be selected after prerequisites; no multipart, CORS, ORM or frontend library is needed now.

Proposed files, **not existing implementation**:

| Unit | Proposed paths and boundary |
|---|---|
| Package/config | server/package.json, package-lock.json, .env.example; src/config/env.mjs owns all environment reads |
| HTTP bootstrap | src/app.mjs exports the app factory; src/start.mjs alone binds configured PORT on all interfaces |
| Shared helpers | src/shared/errors.mjs, validation.mjs; src/db/pool.mjs and transactions.mjs |
| Auth only | src/features/auth/router.mjs and repository.mjs; src/middleware/auth.mjs exports verified-principal/role middleware |
| Schema/seed | server/db/migrations/001-foundation.sql and seed.mjs; fixture generator for valid 1,024-byte synthetic PDFs |
| Tests | server/test/foundation.test.mjs first; later seed/auth tests and isolated HTTP/DB/file helpers |
| Future deliverables | checks/pa4/ foundation RED/GREEN evidence and docs/handoffs/pa4/FOUNDATION-HANDOFF.md after code is verified |

Exact exports/principal fields must be reviewed with the first tests, then documented from actual code. No generic allow-all ownership helper. Production domain routers and public health/debug/reset/test-clock routes are excluded. A middleware proof router is test-only.

## Database prerequisite and safe local preparation

Observed locally:

- Node **v24.17.0**, npm **11.13.0**. Node 22 slim execution remains unverified.
- Windows service postgresql-x64-17 is running. Executables are under `D:\BACKUPDATA\TN\HCMUS\db\PostgreSQL\bin`.
- `postgres.exe --version`: PostgreSQL **17.12**.
- `pg_isready.exe -h localhost -p 5432 -t 3`: **accepting connections**.
- `psql.exe -X -w -h localhost -p 5432 -U postgres -d postgres -Atc "SELECT current_user, current_setting('server_version');"`: failed with **fe_sendauth: no password supplied**. This was read-only, used no guessed password, and made no database change.

The older BASELINE.md environment observation is historical and is left intact. A running service is insufficient to claim successful DB access. No disposable database is known yet. No .env/password store was read; no local account or authentication configuration was changed.

Suggested local preparation, **not executed**: the user opens psql using their PostgreSQL administrator account and enters its password locally when prompted. The following psql commands create a new isolated role and two new databases. Confirm these names are unused; if an object already exists, inspect it and choose a new name rather than dropping or reassigning it.

```text
CREATE ROLE clubflow_thuy LOGIN;
\password clubflow_thuy
CREATE DATABASE clubflow_thuy_foundation OWNER clubflow_thuy;
CREATE DATABASE clubflow_thuy_test OWNER clubflow_thuy;
```

Use the interactive \password prompt so the new password is not put in SQL history or chat. Keep the resulting connection URL local; report only successful connection and the disposable DB name. The future application reads DATABASE_URL only; run tests with the test DB URL and the demo server/seed with the foundation DB URL. Separate upload directories must be used for tests and demo data. Neither database is a teammate's working DB. Seed/reset is allowed only after verifying the selected disposable target.

Do not replace password authentication with trust or reset an administrator password for this task. No cloud, SQLite or in-memory database substitution.

## Contract and seed review

Read the supplied PA4 rubric/final brief, requirements guide, backend/frontend documentation, checker instructions, current API resources, historical allocation/integration record, foundation prompt and P00–P05 plan. Archived mock decisions are context; current PA4 per-file fresh-seed rules supersede their one-mock sequence.

| Interface | Foundation requirement retained |
|---|---|
| Contract | 27 indexed endpoints, 118 paired examples; no amendment needed for the reviewed foundation interface |
| Login | POST /api/auth/login only; email/password validation; five accounts; exact token/user success keys; same 401 INVALID_CREDENTIALS for unknown account/wrong password |
| Errors | One {error:{code,message,fields}} envelope; shared default messages; preserve documented exception fields later |
| Seed | CF-2026-01 published/open; three departments/positions; rooms R01/R02; three 20-minute slots; interviewer qualifications/availability |
| Applications/CVs | A01/A02 belong to studentA; rejected A03 belongs to studentB; next A04/cv-A04; A01 private note exactly `Relevant writing experience.`; valid synthetic PDF bytes and derived 1,024-byte metadata |
| Constraints | Same-campaign references; unique applicant/campaign/position; incomplete drafts and conflicting draft assignments remain representable |
| Lifecycle | No seeded schedule/interviews/assessments/decisions/publication/notifications; persisted APP_TODAY workflow clock separate from real JWT time |
| Privacy/interfaces | Generated private CV storage keys; separate Executive and owner/interviewer projections; record-level enforcement remains with later resource routes |

P02 is not a certification of all state transitions. The static parser cannot prove semantics, privacy, SQL constraints, valid PDF rendering, actual signatures/expiry, or per-file HTTP acceptance. No API/seed requirement was changed to obtain a passing check. Product-owner wording D8 is still unresolved; no answer or teammate approval was invented.

## Actual checks and limits

| Command/check | Actual result |
|---|---|
| git status --short; relevant tracked and staged diffs | Existing preparation group identified; index empty; server absent |
| node checks/pa4/static-contract-check.mjs --repo . --json checks/pa4/thuy-foundation-review-static.json | PASS: 9 files, 27 endpoints, 118 pairs, no reported failures; seven informational non-executable headings |
| Python hashlib against archive manifest | 45 files checked, zero mismatches |
| git diff --check | Exit 0 before edits and on final rerun; incidental trailing whitespace in the appended prompt transcription was removed without changing its wording |
| git diff --exit-code -- server/test mock client BACKEND.md contract-check.mjs contract-check-README.md docs/api/01-auth.md … docs/api/08-notifications.md | Exit 0 before documentation edits; BACKEND subsequently received only the checkpoint above |
| PostgreSQL version/readiness/read-only connection | 17.12 ready; connection authentication unavailable, as detailed above |

Initial sandbox commands could not access the named workspace; the read-only checks and documentation writes used reviewed elevated tool access. An initial Python prose display failed on Windows cp1252 output; rerunning with UTF-8 resolved the display. Neither failure is a backend test result.

Not run: dependency install, npm test, seed, live checker, JWT/injection/CORS/private-CV tests, all-branch secret audit, browser C1–C11, rebuild, clean-copy/offline/Node 22 rehearsal. No runtime acceptance score increase is supported.

## Exact next checkpoint

1. Establish access to newly created disposable PostgreSQL databases through local configuration; verify version/identity without printing the URL or secrets.
2. Prepare the first coherent P03 test unit and proposed production interfaces. Real HTTP checks cover contract-shaped unknown-route/malformed-JSON handling and S2 missing-secret/S3 Origin behavior, with successful controls where applicable. Missing infrastructure/imports are setup failures, not meaningful security RED.
3. Run and capture actual results; show original test diff and exact test-only file list. Request the explicit test commit required by foundation section 7 before implementing that unit. Already-secure defaults must remain secure.
4. Only after the real reviewed checkpoint, implement the smallest approved unit and capture GREEN; then repeat for seed and auth. Stop before P06.

There is no foundation test diff, RED result, implementation-only file list or pullable teammate handoff yet. Those are future checkpoints, not omitted successes.

Final document verification: balanced code fences, no replacement characters and no broken local Markdown links across the four edited Markdown documents. Reviewed git diff -- server/test docs/api mock and untracked paths: no tests/mock changes; only the pre-existing API README archive-link diff remains. No server directory exists.
