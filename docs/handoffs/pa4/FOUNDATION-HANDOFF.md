# ClubFlow PA4 — Shared Foundation Handoff

Prepared December 6, 2026 for My and Tiến. P00–P05 foundation is implemented and locally verified. **Foundation source accompanies this checkout.** The user authorized publication of the required preparation and implementation groups, excluding the local personal execution prompt. Consult actual Git history for source commits and the remote branch for publication state; no placeholder implementation hash is claimed.

December 7 continuation: P06 adds four campaign endpoints locally after test checkpoint e40ab40. This handoff retains the historical P00?P05 inventory below; use [BACKEND.md](../../../BACKEND.md) and [P06 verification](../../../checks/pa4/THUY-P06-CAMPAIGNS-GREEN.md) for current status. Migration 002 and an explicit disposable-demo reseed are required for the new source; implementation is not committed/pushed.

## 1. What is ready

Express/ESM bootstrap; one configuration module; PostgreSQL pool/transactions; migration 001; repeatable seed and private synthetic CV files; POST /api/auth/login; signed JWT verification; role/owner helpers; common errors/login validation; isolated real HTTP/DB test harnesses.

Production route inventory: **POST /api/auth/login only**. The remaining 26 contracted endpoints belong to later feature work. No production health/debug/reset/test-clock/role-switch/test route exists. Retained frontend/mock/dist were not changed or rebuilt.

Verified: 25/25 tests, Node 22 clean-copy offline install/test, 3/3 fresh-seed auth checker examples, repeated seed, independent opening of all seed PDFs, startup/missing-secret and restart persistence. [Acceptance and limitations](../../../checks/pa4/FOUNDATION-ACCEPTANCE.md).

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

Thuý owns package/lockfile, app registration, config/errors/auth, DB/schema/seed/migration ordering and shared test infrastructure. My/Tiến export their owned routers and coordinate their registration in src/app.mjs before the final notFound/errorHandler. Do not use the test injection callback as a production plugin mechanism.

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
| db/seed.mjs | seedDatabase(config,{schemaName='clubflow'}); CLI through npm run seed |

Use bound query values for every request value. A DB helper cannot protect SQL a caller has already concatenated. Only validated internal identifiers may become SQL text; the namespace helper demonstrates the allowed pattern. No second environment-reading module or alternate DB locator.

A transaction callback receives query(text,values) on one client. Return commits and returns the callback value; throw rolls back and propagates the error; all paths release the client. A failed rollback discards it. Pool limits are max 4, connection 3 s, idle 1 s, statement 10 s. Close every pool and server in tests.

## 4. Auth, errors and safe projections

POST login accepts only email/password and no query. It normalizes email, preserves the supplied password, checks a salted scrypt hash and returns exactly {token,user:{id,name,role,email}}. Wrong password and unknown account both return 401 INVALID_CREDENTIALS. Unknown inputs such as role/userId are field-specific 400.

Tokens are HS256, valid for one hour, based on actual time. Middleware verifies signature/allowed algorithm/expiry/subject/role/issuance/lifetime; maximum accepted lifetime is 24 hours. A missing JWT_SECRET stops startup. There is no fallback, decode-only auth or body-selected identity.

authenticate(config) creates **req.auth = {userId,role}** from a verified token. requireRole checks that context, never body/query. assertOwner compares it with an owner ID loaded by backend data access and returns generic 404 for a mismatch; it neither grants Executive access automatically nor decides Interviewer assignment.

The real test-only integration pattern is in test/security.test.mjs: authenticate -> requireRole -> load/check ownership -> handler. Test routes are passed through configureRoutes only by the harness and are absent from normal startup. Do not copy their /__test__/ paths into production.

Each feature must still prove its own role, ownership, list filtering and assigned-CV access. Applicant/Interviewer serializers must not select or expose reviewer_notes, assessments/unpublished outcomes from Executive projections. A01's private note is exactly **Relevant writing experience.** Test every permitted GET for its absence in those roles.

Shared envelope: {error:{code,message,fields}}. Use validationError for typed field failures, HttpError for documented refusals and documented exceptional fields when implemented. Preserve reason/application IDs for domain conflicts. Unexpected exceptions become generic 500 without diagnostics. Malformed JSON is 400. The 100 KiB JSON limit is unrelated to the later 5 MB multipart CV limit.

## 5. Schema, fixture and clock contract

Default namespace clubflow; migration db/migrations/001-foundation.sql recorded in schema_migrations. Coordinate future changes as new reviewed migrations; no competing seed/schema or session system.

Important fields:
- applications: id,campaign_id,applicant_id,position_id,full_name,student_id,email,motivation,submitted_at,status,reviewer_notes.
- cvs: id,application_id,file_name,mime_type,size_bytes,storage_key.
- workflow_state: campaign_id,current_at,phase.
- id_counters: name,next_value; application 4, interview/assessment/notification 1.
- campaigns applications_closed distinguishes workflow closure; schedules.state/confirmed_at are the future confirmation source.

Composite FKs enforce same-campaign references. UNIQUE(campaign_id,applicant_id,position_id) keeps A01/A02 independent and blocks repeats. Assessment/interview/publication/notification uniqueness supports later atomic handlers. Draft dates/quotas may be incomplete; draft assignments may be unassigned or conflict. No draft overlap exclusion prevents later diagnosis.

Seed: one club/current published-open CF-2026-01; Content/Communications quotas 3 and Design 2; complete R01/R02 setup with three 20-minute slots on December 1, 09:00–10:00; int-content covers Content/Design, int-comms Communications. Both interviewers/rooms have all slots available.

StudentA owns submitted A01/A02; studentB owns rejected A03. Both selected slots are 09:00/09:20. Next application **A04** and CV **cv-A04** are not seeded. Obtain future IDs transactionally through id_counters; do not use count()+1 or invent a second CV counter. Full demo credentials and contact/motivation fixtures are in BACKEND.

No schedule/interview/assessment/decision/publication/notification is seeded. My's confirmation workflow and Tiến's assessment/results APIs must create them under their own tests.

APP_TODAY is the persisted workflow seed anchor, not JWT time. Generation closes at the default 2026-11-30T18:00:00+07:00; confirmation records that instant and advances workflow time to December 1 10:00; publication to 10:05. These transitions remain future feature work. Implement them transactionally with their domain locks. Do not add a public clock/reset route.

Confirmation must later lock campaign/setup/submission/screening/schedule changes without disabling subsequent assessments/results. The DB schema alone does not enforce those business locks, scheduling qualification, overlap detection or public visibility.

## 6. CV write/read boundary

Thuý owns future file writes/deletes; Tiến owns authorization and streaming reads. Storage is local, private, under UPLOAD_DIR/clubflow. Keys are server-generated and relative to that app-owned root, never original-filename-derived. Seed uses seed/A01.pdf–A03.pdf; DB display filenames are CV_StudentA_A01.pdf, CV_StudentA_A02.pdf and CV_StudentB_A03.pdf.

Metadata is application/pdf and exactly 1,024 bytes, derived from generated bytes. These are valid synthetic PDFs, independently opened with pdftotext; no real student documents or signature-only stand-ins. API-safe CV projection maps DB fields to id/fileName/mimeType/sizeBytes and omits storage_key.

No upload/download/static-file route exists. Later submission must enforce %PDF- and <=5,242,880 bytes and leave no row/file on refusal. Later GET CV must authorize Executive, owner Applicant or confirmed assigned Interviewer and serve application/pdf without exposing notes or internal paths.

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

Next feature ownership remains unchanged: My schedule/confirmation and inherited shared client; Tiến setup/review/CV read/assessment/Executive results; Thuý campaigns/submission/own views/notifications plus integration. Stop this foundation task before P06. Feature tests, full per-resource S1/S4/S5, all R1–R8 requests, all 27 endpoints, frontend C1–C11/rebuild and full Linux marking rehearsal remain to be done.
