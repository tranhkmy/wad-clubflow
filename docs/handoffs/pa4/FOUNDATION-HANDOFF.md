# ClubFlow PA4 — Shared Foundation Handoff

Prepared December 6, 2026; refreshed after Tiến’s P12 implementation. **Snapshot:** local `feat/tien-pa4` at `1e72bfb`; published `origin/feat/tien-pa4` at `2f16c2e` (through P09); `origin/main` at `01448a6` (shared foundation). P12’s RED and implementation commits are local at this snapshot. No published Express schedule/confirmation implementation was found in the remote branches or open PRs checked.

December 7 continuation: P06 adds four campaign endpoints locally after test checkpoint e40ab40. This handoff retains the historical P00?P05 inventory below; use [BACKEND.md](../../../BACKEND.md) and [P06 verification](../../../checks/pa4/THUY-P06-CAMPAIGNS-GREEN.md) for current status. Migration 002 and an explicit disposable-demo reseed are required for the new source; implementation is not committed/pushed.

Current integration: both teammate branches are included through origin/main (3026872), and remaining applicant endpoints are implemented locally. The original foundation inventory below is historical. Read [integration handoff](INTEGRATION-HANDOFF.md) for current run/check/publication state.

## 1. What is ready

Express/ESM bootstrap; one configuration module; PostgreSQL pool/transactions; migration 001; repeatable seed and private synthetic CV files; POST /api/auth/login; signed JWT verification; role/owner helpers; common errors/login validation; isolated real HTTP/DB test harnesses.

**PA4: 14 of 27 contracted endpoints are mounted on the local branch.** This is an implementation count, not a contract pass count. No production health/debug/reset/test-clock/role-switch/test route was added. The retained frontend and mock are not evidence of a rebuilt client on Express.

| Slice | Commit(s) | Evidence and limits |
|---|---|---|
| P00–P05 foundation/login (1 endpoint) | `f0672ff`, merged as `01448a6` | [Foundation acceptance](../../../checks/pa4/FOUNDATION-ACCEPTANCE.md): 25/25 tests, Node 22 Windows clean-copy install/test, live auth 3/3, repeated seed, synthetic PDF checks, startup and restart persistence. |
| P07 setup and Applicant slots (3 endpoints) | RED `685bcdc`; implementation `b351b78` | [P07 GREEN](../../../checks/pa4/TIEN-P07-GREEN.md): 32/32 tests and fresh-seed `03` strict live 14/14. The setup lock was exercised using fixtures; real P11 and browser C4 are pending. |
| P09 Executive screening and protected CV reads (4 endpoints) | RED `af5f9f5`; implementation `2f16c2e` | [P09 GREEN](../../../checks/pa4/TIEN-P09-GREEN.md): 39/39 tests; live `04` 19/26 in default mode, with seven failures depending on missing P08 routes or A04. Seed PDFs and confirmed-state fixtures verify the read path; real upload-to-read remains pending. |
| P12 interview reads, assessments and Executive results/publication (6 endpoints) | RED `9dc8147`; implementation `1e72bfb` | [P12 GREEN](../../../checks/pa4/TIEN-P12-GREEN.md): 43/43 tests with the four original P12 assertions unchanged. Confirmed interviews and timing are fixture-backed; notification rows are verified directly. Live `06`–`08` and Applicant-facing verification remain pending. |

**Still missing (13 endpoints):** Thuý’s P06 campaigns, P08 submission and Applicant own application reads, and Applicant notification read; My’s P10/P11 schedule and confirmation. These block the full S4 role/ownership matrix, fresh-seed contract rehearsal, and the C1–C11 browser flow on Express. The static checker passes at 27 endpoints and 118 executable pairs; that does not close runtime gaps.

## 2. New-checkout setup

Use PostgreSQL 17 and Node 22+. Actual checks used PostgreSQL 17.12, Node 22.23.5 Windows and Node 24.17.0. Linux slim/resource-limit and full external-network-blocking rehearsal remain pending.

Create your own disposable demo/test databases and local upload locations. From server/:

```sh
npm ci --ignore-scripts
# New checkout: copy .env.example to .env and configure local values.
npm run seed
npm start
# With a separate disposable test DB in .env.test:
npm test
```

Use npm.cmd on Windows when needed. .env/.env.test are ignored; do not overwrite teammates' files, share credentials or commit them. The user-local interactive setup helper in .tmp is not part of this handoff; use the tracked .env.example.

Five variables: DATABASE_URL, JWT_SECRET, PORT (3001), APP_TODAY (2026-11-29T09:00:00+07:00), UPLOAD_DIR. See [BACKEND](../../../BACKEND.md#2-how-to-run) for exact semantics. No CORS/object-store variable is read. Existing Vite /api forwarding remains the client connection strategy.

npm test loads .env then optional .env.test, with pre-existing process variables taking precedence. Tests create random schemas and temporary files; they do not reset the default clubflow schema. npm run seed deliberately resets default app tables and its app-owned files. Stop the API before demo reseed. Ordinary npm start never seeds/migrates/resets data.

Pinned packages: express 5.3.0, pg 8.23.1, jsonwebtoken 9.0.3. No multipart dependency yet. Packages work with install scripts disabled and require no runtime download. The temporary checksummed Node 22 test binary is ignored, not shipped or required by the server.

## 3. Registration and shared interfaces

Thuý owns package/lockfile, shared app registration, config/errors/auth, DB/schema/seed/migration ordering and shared test infrastructure. The local branch already mounts Tiến’s P07 router at `/api/campaigns` and P09/P12 routers at `/api` in `server/src/app.mjs`, before `notFound`/`errorHandler`. When integrating branches, preserve those mounts and add the remaining routers using the same config/database/schema. Do not use the test injection callback as a production plugin mechanism.

Actual auth registration in src/app.mjs:

```js
app.use('/api/auth', createAuthRouter({
  config,
  database: app.locals.database,
  schemaName,
}));
```

createApp({config,database?,schemaName?,configureRoutes?}) returns an unbound Express app. database/schemaName injection supports isolated tests; normal startup uses the clubflow namespace. app.locals.config/database/ownsDatabase describe its shared resources. If a harness injects a DB, it owns cleanup. If a raw factory caller lets the app create a DB, that caller must close app.locals.database; startServer handles the normal listener's owned pool lifecycle.

startServer(config=loadConfig()) binds PORT on all interfaces, returns the HTTP listener and closes its owned pool on listener close. Closing a listener never resets data.

| Module | Exact interface |
|---|---|
| src/config/env.mjs | loadConfig(env=process.env), ConfigurationError; frozen port/databaseUrl/jwtSecret/appToday/uploadDir |
| src/db/database.mjs | createDatabase(config,{max=4}) -> query(text,values), transaction(callback), close() |
| src/db/namespace.mjs | schemaIdentifier(name='clubflow'); safe quoted namespace, generated test namespace overrides only |
| src/shared/errors.mjs | HttpError(status,code,message,fields={}), validationError(fields), notFound, errorHandler |
| src/shared/validation.mjs | validateLogin(body,query); later resources supply their own field/path/query validation |
| src/shared/passwords.mjs | hashPassword(password), verifyPassword(password,storedHash) |
| src/features/auth/repository.mjs | createAuthRepository(database,{schemaName}) -> findUserByEmail(email) |
| src/features/auth/router.mjs | createAuthRouter({config,database,schemaName}) |
| src/middleware/auth.mjs | authenticate(config), requireRole(...roles), assertOwner(principal,ownerId,notFoundMessage) |
| src/db/campaign-lock.mjs | `lockCampaign(tx, { schemaName, campaignId, userId })` acquires the campaign row lock in the caller’s transaction, scoped to the user’s club |
| src/features/interview-setup/repository.mjs | `readCampaignSlots(dbClient, { schemaName, campaignId })` returns canonical `{id,startsAt,endsAt}` rows ordered by time and ID; caller supplies authorization and transaction when needed |
| src/features/application-review/cv-file.mjs | `openPrivateCv(uploadDir, key)` resolves a stored key under `UPLOAD_DIR/clubflow` and returns an opened handle and size or `null`; call only after authorization, and close or stream the handle |
| db/seed.mjs | seedDatabase(config,{schemaName='clubflow'}); CLI through npm run seed |

Use bound query values for every request value. A DB helper cannot protect SQL a caller has already concatenated. Only validated internal identifiers may become SQL text; the namespace helper demonstrates the allowed pattern. No second environment-reading module or alternate DB locator.

A transaction callback receives query(text,values) on one client. Return commits and returns the callback value; throw rolls back and propagates the error; all paths release the client. A failed rollback discards it. Pool limits are max 4, connection 3 s, idle 1 s, statement 10 s. Close every pool and server in tests.

## 4. Auth, errors and safe projections

POST login accepts only email/password and no query. It normalizes email, preserves the supplied password, checks a salted scrypt hash and returns exactly {token,user:{id,name,role,email}}. Wrong password and unknown account both return 401 INVALID_CREDENTIALS. Unknown inputs such as role/userId are field-specific 400.

Tokens are HS256, valid for one hour, based on actual time. Middleware verifies signature/allowed algorithm/expiry/subject/role/issuance/lifetime; maximum accepted lifetime is 24 hours. A missing JWT_SECRET stops startup. There is no fallback, decode-only auth or body-selected identity.

authenticate(config) creates **req.auth = {userId,role}** from a verified token. requireRole checks that context, never body/query. assertOwner compares it with an owner ID loaded by backend data access and returns generic 404 for a mismatch; it neither grants Executive access automatically nor decides Interviewer assignment.

The real test-only integration pattern is in test/security.test.mjs: authenticate -> requireRole -> load/check ownership -> handler. Test routes are passed through configureRoutes only by the harness and are absent from normal startup. Do not copy their /__test__/ paths into production.

Each feature must still prove its own role, ownership, list filtering and assigned-CV access. Applicant/Interviewer serializers must not reuse Executive projections or expose private screening notes or draft results. The assigned Interviewer may read their own documented assessment; Applicant responses must not expose assessments. A01’s private note is exactly **Relevant writing experience.** Test every permitted GET for its absence in those roles.

Shared envelope: {error:{code,message,fields}}. Use validationError for typed field failures, HttpError for documented refusals and documented exceptional fields when implemented. Preserve reason/application IDs for domain conflicts. Unexpected exceptions become generic 500 without diagnostics. Malformed JSON is 400. The 100 KiB JSON limit is unrelated to the later 5 MB multipart CV limit.

## 5. Schema, fixture and clock contract

Default namespace clubflow; migration db/migrations/001-foundation.sql recorded in schema_migrations. Coordinate future changes as new reviewed migrations; no competing seed/schema or session system.

Important fields:
- applications: id,campaign_id,applicant_id,position_id,full_name,student_id,email,motivation,submitted_at,status,reviewer_notes.
- cvs: id,application_id,file_name,mime_type,size_bytes,storage_key.
- workflow_state: campaign_id,current_at,phase.
- id_counters: name,next_value; application 4, interview/assessment/notification 1.
- campaigns applications_closed distinguishes workflow closure; schedules.state/confirmed_at is the confirmation source consumed by P07/P09/P12.

Composite FKs enforce same-campaign references. UNIQUE(campaign_id,applicant_id,position_id) keeps A01/A02 independent and blocks repeats. Assessment/interview/publication/notification uniqueness supports later atomic handlers. Draft dates/quotas may be incomplete; draft assignments may be unassigned or conflict. No draft overlap exclusion prevents later diagnosis.

Seed: one club/current published-open CF-2026-01; Content/Communications quotas 3 and Design 2; complete R01/R02 setup with three 20-minute slots on December 1, 09:00–10:00; int-content covers Content/Design, int-comms Communications. Both interviewers/rooms have all slots available.

StudentA owns submitted A01/A02; studentB owns rejected A03. Both selected slots are 09:00/09:20. Next application **A04** and CV **cv-A04** are not seeded. Obtain future IDs transactionally through id_counters; do not use count()+1 or invent a second CV counter. Full demo credentials and contact/motivation fixtures are in BACKEND.

No schedule/interview/assessment/decision/publication/notification is seeded. Current tests arrange draft/confirmed rows in disposable schemas where P10/P11 are prerequisites; the public P12 routes persist assessments, decisions, publication and notifications. Final evidence must create the prerequisites through the real API.

APP_TODAY is the persisted workflow seed anchor, not JWT time. P10 generation must close the campaign at `closesAt` (default `2026-11-30T18:00:00+07:00`). P11 confirmation must atomically mark the schedule confirmed at that closed time, persist interviews from the assigned rows with IDs from the `interview` counter, and move `workflow_state` to `interviews_complete` at the end of the configured interview window (default December 1, 10:00). P12 reads those stored IDs and compares `current_at` to each `ends_at`. Publication advances the clock and writes results and notifications as described in T4. Do not add a public clock/reset route.

Confirmation must later lock campaign/setup/submission/screening/schedule changes without disabling subsequent assessments/results. The DB schema alone does not enforce those business locks, scheduling qualification, overlap detection or public visibility.

## 6. CV write/read boundary

Thuý owns future file writes/deletes; Tiến owns authorization and streaming reads. Storage is local, private, under UPLOAD_DIR/clubflow. Keys are server-generated and relative to that app-owned root, never original-filename-derived. Seed uses seed/A01.pdf–A03.pdf; DB display filenames are CV_StudentA_A01.pdf, CV_StudentA_A02.pdf and CV_StudentB_A03.pdf.

Metadata is application/pdf and exactly 1,024 bytes, derived from generated bytes. These are valid synthetic PDFs, independently opened with pdftotext; no real student documents or signature-only stand-ins. API-safe CV projection maps DB fields to id/fileName/mimeType/sizeBytes and omits storage_key.

The protected GET CV route is implemented for Executive, owner Applicant, or confirmed assigned Interviewer. It sends the PDF with `nosniff` and no public static-file route. P08 upload remains pending: authenticate before multipart parsing, enforce the 5,242,880-byte limit during parsing, check `%PDF-` independently of the declared type/name, preserve the documented 400 field error, and leave no row or file on refusal.

Reseed deliberately reconciles only app-owned files, restores missing PDFs, removes stale app uploads and preserves unrelated UPLOAD_DIR content. It stages/switches directories with rollback restoration, not a crash-atomic filesystem/database transaction. Do not reseed while teammates use their own DB/upload folders.

## 7. Evidence, history and remaining work

Preparation/archive commit: d35f473 (created after implementation review; not a reconstructed pre-task checkpoint).

Original test-only commits, authorized individually:
- ee2709e — HTTP/config tests.
- 597d2cd — DB binding/transaction tests.
- be3f170 — schema/seed/fixture/persistence tests.
- fffaf7a — login/JWT/security tests and isolated helper.

Use git log --oneline -- server to inspect actual implementation history. Teammates can pull the source/dependency/docs/evidence and required preparation files after the authorized push succeeds.

[Acceptance](../../../checks/pa4/FOUNDATION-ACCEPTANCE.md) links 25/25 results, clean Node22 install/tests, live 3/3 auth, PDF/seed/startup checks and secret audit. Missing-import/absent-route failures were not meaningful security RED; the real strict-note constraint failure and unchanged-test fix are preserved.

A first Node24 Windows checker process aborted after reporting 3/3; that process exit is not counted as a successful run. The final Node22 checker exited 0. UTF-8 display and a Windows network-introspection probe also needed tool-level correction, without changing tests/requirements. Limitations are recorded rather than relabelled as backend passes.

Next integration work: My lands P10/P11 and shared client changes; Thuý lands P06/P08 and Applicant-facing notifications/results; Tiến supplies the existing slice evidence and leads the S4 matrix. After those routes are available, run the real shortlist → generate/confirm → assess → decide/publish → Applicant result/notification flow. Recheck the shared lock and privacy assertions, then rehearse each contract file from an independent fresh seed before the built-client and restart walk. The Linux Node 22 slim/resource-capped rehearsal remains pending.

## 8. T1–T8 decisions and integration status

Tiến’s review against Sessions 9 and 10 is complete. The user authorized following these decisions without a separate team approval step where they satisfy the existing specs and constraints. This does not imply teammate acceptance, completion of their work, or product-owner approval of D8. If an accepted policy adds externally visible behavior, record it in the contract with examples before changing code.

| ID | Working decision | Current status / next action |
|---|---|---|
| **T1 — Campaign lock** | Use the shared transaction and parameterized campaign-row `FOR UPDATE`; lock campaign first, then related rows/counters. Recheck target and state inside the lock. C9 locks source-data writes, not assessments or draft results. Initial draft creation without a row uses the unique current-campaign index; retry a concurrent insert under the normal lock. | Helper and Tiến’s writes implemented; concurrent P12 publication verified. P06/P08/P10/P11 adoption and real confirmation vs. setup/review races are pending. |
| **T2 — Slots and rooms** | Reuse `readCampaignSlots`, stable `slot-HHmm` IDs and canonical bounds. Preserve availability on unchanged slots; new intervals default available for existing club rooms, but only selected rooms are schedulable. Interviewer availability is explicit; reject changes to referenced intervals. | Documented in `03` and implemented/tested in P07; P08/P10 consumption still pending. |
| **T3 — Draft reconciliation** | Under T1, remove only a newly ineligible placement, add a newly shortlisted application as Unassigned in an existing draft, and clear a placement invalidated by setup. Keep other valid placements fixed and preserve `03`/`04` shapes. Re-read the canonical schedule so diagnostics reflect persisted rows. | P07/P09 perform their respective mutations directly; the P09 sibling-placement behavior is fixture-tested. My’s shared reconciliation/diagnostics integration and browser refresh proof are pending. |
| **T4 — IDs, clock and publication** | My allocates `I` IDs; P12 allocates `AS`/`N` from counters (at least two digits), using stored references. Publish in application-ID order at the later of persisted time and window end plus five minutes. In the same transaction persist publication, advance the clock, and create one notification per application with `recipient_id = applications.applicant_id`. Use neutral contract text while D8 remains pending. | Assessment, decision, atomic publication, rollback and retry are fixture-verified; demo time is 10:05. Non-default publication timing is implemented but not separately verified by that fixture. Thuý’s own-result read must join `result_decisions` to `result_publications`; notification reads filter by recipient and follow contract `08` ordering. Real P11/Applicant integration is pending. |
| **T5 — Private CV and stale sessions** | Use private relative generated keys for both seed and real PDFs. Authorize server-side before opening. Keep the same-origin proxy and shared session handling for JSON and PDF 401s: clear only the matching stale token, show a message, and preserve the return path and unsaved form state. Invalid login stays on sign-in. | `openPrivateCv` and protected reads exist; real upload resolver reuse is pending. My’s shared 401 handler, Tiến’s CV wiring to it and a browser run after changing `JWT_SECRET` remain pending. |
| **T6 — Evidence ownership** | Tiến coordinates R4/R8 and S4 evidence; each owner verifies their own routes with allowed and refused calls. My supplies real P11/lock evidence. Thuý leads P08 evidence, combined build and clean-copy rehearsal. Keep fixtures, live contract evidence and browser evidence distinct. | Scoped P07/P09/P12 evidence exists. Full S1–S5 checks, the final original-test replay, shared checklist/rehearsal and integration evidence are pending. |
| **T7 — PA5 gates and dossier** | Proposed allocation: My owns gate tooling/CI, Tiến drafts the seven `HARNESS.md` sections, Thuý verifies backend commands. Use pinned root dev-only Prettier/ESLint and the existing backend tests, with the same commands in CI on Node 22 (at least 22.12 for client tooling) and disposable PostgreSQL 17. | Backend test command exists; formatter/linter config, workflow/runs and dossier were not found. Check for genuine red and green history; disclose any missing milestone evidence rather than reconstructing it. |
| **T8 — Frozen build and submission** | Proposed submitter: Thuý, subject to acceptance. Keep evidence-backed PA4 and PA5 assessments distinct. Rebuild/rehearse, freeze one source/build, tag `final`, verify gates from a fresh checkout of that SHA, and package the repository with `.git`, the matching build and evidence. | Draft scores, final build/tag, fresh-checkout gate log, Actions screenshot, package and submission are pending. |

## 9. PA5 status

`AGENTS.md` and the backend test history exist. Root `AI-LOG.md` contains PA4 entries; the planned verbatim restoration of PA2/PA3 entries from `archive/pa3/AI-LOG.md` is pending. The root `SELF_ASSESSMENT_REPORT.md` is a foundation-era, unscored PA4 template; PA4 evidence refresh and the six PA5 assessment rows are still due. No formatter/linter configuration, Actions workflow/run history, `HARNESS.md`, `checks/gates-final.txt`, `checks/ci-runs.png`, or local/remote `final` tag was found in the checked snapshot. Rules timeline, documented incidents and human gates still need to be assembled into the dossier. No final score or submission is recorded.
