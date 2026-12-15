# Selective FitLife adaptation — December 15, 2026

Source: uncommitted ClubFlow working tree on HEAD `01324b62b5b9612060eea6bd90290f10133b531f`, preserving pre-existing PA5/PA6 edits. Reference inspected: [FitLife commit 6a61217](https://github.com/htham-eituc/ADBS_FitLife/tree/6a61217dab17b6117a848284d5fddfd835ac5cc1), especially migration README, database config, product/member/branch layers and client product API/hooks. This is an assistant-run local review, not a remote CI, tag, release or human acceptance.

## Adopted

1. **Module API clients.** Auth, campaign, application/review, interview setup, assigned interviews/assessment, scheduling and results clients own endpoint/method/payload construction. Existing page hooks keep state/orchestration, and the shared HTTP client preserves token/401/error/multipart behavior. Public campaign reads remain anonymous. Specialized private CV handling stays in its existing client. CSS imports were removed from data handlers while retained view/layout imports continue styling.
2. **Migration separate from seed.** `server/db/migrations.mjs` extracts the existing registry/version ledger/search path/advisory-lock work. Seed calls it inside its original transaction before its original reset/fixture writes. `server/db/migrate.mjs`, exposed by root `npm run db:migrate` and server `npm run migrate`, applies pending registered versions without seeding, truncating or touching uploaded files. Both original SQL files and version names are unchanged.
3. **Current documentation.** Added `server/db/README.md`, updated BACKEND/FRONTEND and the architecture generator. It documents fresh versus existing databases, explicit migrate versus destructive disposable seed, adding future migrations and current verification boundaries.

## Kept as appropriate to ClubFlow

PostgreSQL 17, React/BrowserRouter/Vite/plain CSS, Express, current dependencies and separate client/server lockfiles remain. No SQL Server, ORM, workspace/concurrently dependency, UI library, role-picker auth, stored-procedure rewrite or global cross-account cache was adopted. Transactional workflow/ownership SQL remains in repositories; existing pure/file services retain their actual responsibilities. No pass-through service layer was added.

Database paths remain under `server/db/`. The JavaScript seed is necessary for salted password hashing, synthetic PDF generation, directory staging/restoration and transaction cleanup. Moving it into FitLife-style raw SQL seed files would lose these guarantees. Ordinary startup still performs neither migration nor seed. Current R1–R8/S1–S5, endpoints, payloads, fixture records and original tests are retained.

## Verification

Runtime: Node v24.17.0, existing PostgreSQL database connection for randomized isolated test namespaces, headless Microsoft Edge and cached Playwright.

- `npm run format:check`: exit 0 (`format.txt`). The new DB README initially needed formatting; corrected with the existing formatter without changing the gate.
- `npm run lint`: exit 0 (`lint.txt`).
- `npm test`: original 84/84 pass, no fail/skip/todo, exit 0 (`tests.txt`), 121.49 seconds.
- Migration review: 6/6 pass (`migration-review.test.mjs`, `migration-review.txt`): fresh schema with no demo users/files, repeat preserving ledger timestamps/data, upgrade from 001 preserving an existing club, real SQL failure rolling back partial DDL and ledger, concurrent application serialized once, invalid namespace rejected before connection.
- `npm run build`: exit 0 (`build.txt`), retained dist rebuilt. Existing React Router module-directive warnings are retained in output.
- `npm run docs:api:check`: exit 0 (`docs.txt`). Canonical per-resource contracts unchanged.
- Built-client workflow: 31 checks pass (`workflow-review.json`, `workflow-review.txt`), including real publication, two independent submissions, review/private note, genuine same-applicant conflict, persistence, confirmation locks, assigned assessments, results and own notifications.
- Public/auth regression: 20 checks pass and 16 axe scans report zero violations (`public-review.json`, `public-review.txt`). No captured browser runtime exceptions. These accessibility scans cover public/auth routes, not every internal component.
- 377 protected files byte-identical to task start (`preservation.json`): original server tests, contracts, mock, archives, supplied checker, PA4 evidence and both SQL migrations.
- `git diff --check`: exit 0; existing documentation line-ending advisories remain.

Migration tests create only allowlisted random `cf_seed_<uuid>` schemas; browser runs use the existing randomized `createFixture` helper and synthetic CV files. All temporary schemas are disposed. The ordinary `clubflow` schema was not migrated, seeded or reset by this task. The new CLI is available for an operator to run against their explicitly selected database.

## Reproduction

Use the existing private environment configuration and HARNESS disposable-database setup. From root:

```sh
node --env-file=server/.env --env-file-if-exists=server/.env.test --test checks/pa6/fitlife-adaptation/migration-review.test.mjs
```

For browser regression, serve the retained build at port 4173 and run the new task's `workflow-review.cjs` / `public-review.cjs` with the same env flags. Supply `CLUBFLOW_PLAYWRIGHT` for an installed Playwright module; `public-review.cjs` also uses a local axe 4.10.3 file (`CLUBFLOW_AXE`, or this session's ignored `.tmp/public-design/axe.min.js`). These tools are verification-only and were not added as dependencies.

No new commit/amend/push/PR/tag/ZIP/submission, original test change or historical evidence rewrite was performed. Earlier evidence remains scoped to its original snapshot.
