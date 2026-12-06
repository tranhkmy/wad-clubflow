# ClubFlow — PA4 Backend Foundation

Status, December 7, 2026: the published P00?P05 foundation is extended locally with P06 campaigns. Five production endpoints now exist: login, current/public campaign read, Executive campaign read, draft save and publication. The remaining 22 endpoints and full PA4 integration are pending. P06 tests are committed at e40ab40; its implementation is uncommitted and has not been pushed. See [P06 verification](checks/pa4/THUY-P06-CAMPAIGNS-GREEN.md).

## 1. Team

| Member | Student ID | Responsibility |
|---|---|---|
| Trần Hoàng Khánh My | 24127086 | Scheduling/confirmation; inherited shared frontend/auth/API/router ownership |
| Nguyễn Trần Phương Thuý | 24127248 | Shared backend, schema/seed/auth/tests and integration lead; campaigns; applicant domains next |
| Nguyễn Hoàng Tiến | 24127308 | Interview setup, review/private notes/CV read, assessments and Executive results |

This is the user's allocation, not a claim of separate teammate approval or personal contributions. See [the plan](docs/planning/PA4-PLAN-PROMPT.md) and [foundation handoff](docs/handoffs/pa4/FOUNDATION-HANDOFF.md).

## 2. How to run

Use PostgreSQL **17** and Node **22 or later**. Verification passed on PostgreSQL 17.12, Node 22.23.5 for Windows, and Node 24.17.0/npm 11.13.0. The Linux Node 22 slim container and marking CPU/RAM/process caps have not been reproduced.

From server/:

```sh
npm ci --ignore-scripts
# For a new checkout only: copy .env.example to .env.
# Fill in DATABASE_URL and a long random JWT_SECRET locally.
npm run seed
npm start
# In a separate terminal, with the test database configured:
npm test
```

On Windows use npm.cmd if PowerShell execution policy blocks npm.ps1. Copying is `Copy-Item .env.example .env` in PowerShell or `cp .env.example .env` in a POSIX shell. Preserve existing local configuration files. Create separate disposable demo/test databases and upload locations; never seed a teammate's working database. Credentials stay in ignored local files, not chat or Git.

Start loads optional .env. Test loads .env followed by optional .env.test overrides; externally supplied environment values take precedence over both. Locally .env.test selects the disposable test database. Marking may supply its own empty DATABASE_URL database. Tests create random schemas and OS-temp fixture directories and clean up only their own targets; they do not reset the normal clubflow namespace.

| Variable | Use |
|---|---|
| DATABASE_URL | Required PostgreSQL connection URL; sole database locator; no cloud/file database or alternate setting |
| JWT_SECRET | Required nonblank signing/verifying secret; empty in .env.example; no fallback |
| PORT | Integer 1–65535, default 3001; normal listener binds all interfaces |
| APP_TODAY | Required ISO timestamp with explicit offset; example 2026-11-29T09:00:00+07:00; initial seed/workflow clock, independent of JWT time |
| UPLOAD_DIR | Required local storage root, resolved relative to server/; must be outside server/src; seed owns only its clubflow child |

Only src/config/env.mjs reads these variables. Node's CLI loads the environment files. No CORS_ORIGIN or object-store variables are read. The existing Vite /api proxy needs no CORS grants.

Pinned dependencies: Express 5.3.0, pg 8.23.1, jsonwebtoken 9.0.3. Password hashing uses Node crypto.scrypt; tests use node:test/assert/fetch. No multipart parser, native package, install-script dependency or downloaded runtime engine is required. Clean-copy npm ci --offline --ignore-scripts and all tests passed using cached packages.

### Implemented interfaces and lifecycle

| File | Actual exports/use |
|---|---|
| src/config/env.mjs | loadConfig(env=process.env), ConfigurationError; frozen port/databaseUrl/jwtSecret/appToday/uploadDir |
| src/app.mjs | createApp({config,database?,schemaName?,configureRoutes?}); no listening side effect; normal namespace clubflow; harness injection only |
| src/start.mjs | startServer(config=loadConfig()); PORT/all interfaces; returns listener and closes an owned DB pool on listener close |
| src/db/database.mjs | createDatabase(config,{max=4}); query(text,values), transaction(callback), close(); callback uses one client and commits/rolls back/releases |
| src/db/namespace.mjs | schemaIdentifier(name); allowlists clubflow or generated cf_seed_/cf_auth_ test namespaces |
| src/shared/errors.mjs | HttpError, validationError, notFound, errorHandler; common contract envelope |
| src/shared/validation.mjs | validateLogin(body,query); typed body, supported keys and no query parameters |
| src/shared/passwords.mjs | hashPassword, verifyPassword; salted scrypt format and constant-time hash comparison |
| src/features/auth/repository.mjs | createAuthRepository(database,{schemaName}); findUserByEmail with bound SQL |
| src/features/auth/router.mjs | createAuthRouter({config,database,schemaName}); POST /login mounted at /api/auth |
| src/features/campaigns/{router,repository,validation}.mjs | Four campaign endpoints; typed nested validation, public/draft visibility, atomic publication, stable IDs/order and confirmation guard |
| src/middleware/auth.mjs | authenticate(config), requireRole(...roles), assertOwner(principal,ownerId,notFoundMessage) |
| db/seed.mjs | seedDatabase(config,{schemaName='clubflow'}); npm run seed entry point |
| db/synthetic-pdf.mjs | syntheticPdf(applicationId); valid 1,024-byte synthetic fixture |

Verified principal: req.auth = {userId,role}, set only after JWT signature/algorithm/claims verification. It contains no password, private note or client-selected identity. The owner helper compares a verified principal with an owner ID loaded by the handler; it does not replace role checks, assigned-interviewer checks or safe database filtering.

### Verification and history

- [25/25 workspace tests](checks/pa4/thuy-p05-green.txt).
- [Node 22 clean-copy install/tests](checks/pa4/thuy-foundation-node22-clean.txt), including offline install with scripts disabled.
- [Fresh-seed live 01-auth](checks/pa4/thuy-p05-live-auth.txt): 3/3, exit 0, original checker unchanged. Token value notes are expected because examples contain illustrative mock tokens; retained notes redact bearer values.
- [Node 22 startup/restart checks](checks/pa4/thuy-foundation-node22-startup.txt).
- [Seed repeat/PDF independent opening](checks/pa4/thuy-p04-demo-seed-pdf.txt).
- [Secret audit](checks/pa4/thuy-foundation-secret-audit.json) and [manual review](checks/pa4/FOUNDATION-ACCEPTANCE.md).

Authorized test-only commits: ee2709e (HTTP/config), 597d2cd (DB), be3f170 (seed), fffaf7a (auth/security/helper). These precede their corresponding code. Initial import/absent-route failures were setup/feature failures, not meaningful security RED. An actual overly strict absent-note constraint failure was fixed in implementation while preserving original assertions; [first run](checks/pa4/thuy-p04-first-run.txt) and [GREEN](checks/pa4/thuy-p04-green.txt) remain available. No pre-task cleanup commit was created retrospectively.

## 3. Demo accounts

These are public course/demo credentials; the database stores salted hashes only.

| Name in examples | Role | E-mail | Password |
|---|---|---|---|
| exec | Executive | exec@clubflow.test | exec-demo |
| studentA | Applicant | studenta@clubflow.test | studenta-demo |
| studentB | Applicant | studentb@clubflow.test | studentb-demo |
| int-content | Interviewer | int-content@clubflow.test | int-content-demo |
| int-comms | Interviewer | int-comms@clubflow.test | int-comms-demo |

## 4. Data model and seed

The app owns the clubflow PostgreSQL schema. Migrations db/migrations/001-foundation.sql and 002-campaign-order.sql are applied once by the explicit seed command and recorded in schema_migrations(version,applied_at). Migration 002 adds persisted department/position ordering without editing released 001. Upgrading this local disposable checkout requires npm run seed before startup; that command resets demo data. Startup never migrates or resets data. A separate non-reset upgrade command is not supplied yet. Thuý owns migration ordering; later owners coordinate new migrations rather than editing a released migration or introducing separate schemas/auth systems.

| Tables | Main fields and relationships |
|---|---|
| clubs, users | Stable IDs; club membership; unique normalized email; one executive/applicant/interviewer role; password_hash only |
| campaigns, departments, positions | Campaign/club, editable text/dates/status; one current campaign per club; composite campaign/department/position references; nullable draft dates/quotas |
| interview_setups, slots | One date/window/duration per campaign; durations 15/20/30; campaign-scoped slot IDs and timestamptz boundaries |
| rooms, selected_rooms, room_availability | Existing club rooms; campaign selection and slot availability constrained to that club/campaign |
| interviewer_positions, interviewer_availability | Existing interviewer-role accounts, qualified campaign positions and campaign slots |
| applications, application_availability | Separate IDs, owner, position, submitted contact/motivation/time, screening status and private reviewer_notes; UNIQUE(campaign_id,applicant_id,position_id); same-campaign slots |
| cvs | One CV per application; public ID, display file_name, PDF mime_type, byte size and private storage_key |
| schedules, schedule_assignments, interviews | One schedule per campaign; one assignment/interview per application; nullable unassigned placements; no draft overlap exclusion; confirmed interviews reference assignments |
| assessments | One assessment per interview by its assigned interviewer; nonblank notes, pass/fail recommendation, submitted time |
| result_decisions, result_publications, notifications | Independent per-application final decisions; one publication per campaign; one notification per application with recipient constrained to its owner |
| workflow_state, id_counters | Persisted current_at/phase; transactionally usable counters; next application 4, interview/assessment/notification 1 |

The fresh seed is published/open CF-2026-01, ClubFlow Recruitment 2026, hosted by club-tech-media (Tech & Media Club). Content/content-member quota 3, Communications/communications-member quota 3, Design/design-member quota 2. It contains the exact campaign text from the current contract.

Setup: December 1, 2026, 09:00–10:00 Asia/Saigon, 20 minutes; slot-0900/0920/0940; rooms R01/R02 and both interviewers available for every slot. int-content qualifies for Content/Design; int-comms for Communications. Applications initially select 09:00 and 09:20 and use the contract motivation.

| ID | Owner | Position | Screening | Submitted local time | CV ID / display filename |
|---|---|---|---|---|---|
| A01 | studentA | Content | submitted | 2026-11-28 10:00 | cv-A01 / CV_StudentA_A01.pdf |
| A02 | studentA | Communications | submitted | 2026-11-28 10:00 | cv-A02 / CV_StudentA_A02.pdf |
| A03 | studentB | Design | rejected | 2026-11-29 09:00 | cv-A03 / CV_StudentB_A03.pdf |

A01's Executive-only note is exactly **Relevant writing experience.** A02/A03 have no note. Missing notes can be NULL or empty internally; future Executive projections normalize that to the contract's string shape, while Applicant/Interviewer projections omit notes. Contact IDs are Student A 24120001 and Student B 24120002 with their demo emails. Next creation is A04/cv-A04; neither is seeded.

No initial schedule, assignment, interview, assessment, decision, publication or notification exists. Schema constraints permit incomplete campaign drafts and conflicting draft assignments for later API diagnosis; they do not implement publication/confirmation policy.

### Clock, reset and persistence

APP_TODAY initializes persisted workflow time. Opening is nine local calendar days before its date at 00:00; closure is the next day at 18:00; interviews are two days later 09:00–10:00. A01/A02 are submitted the previous day at 10:00; A03 at the initial instant. Default opening/closure are November 20/30, 2026.

Future successful generation closes at 2026-11-30T18:00:00+07:00; confirmation records that instant and advances workflow time to 2026-12-01T10:00:00+07:00; publication records 10:05. These transitions belong to later handlers and are not implemented here. JWT issuance/expiry always uses actual time.

npm run seed deliberately resets explicitly listed app tables and restores counters/data/files on empty or seeded databases. It takes a transaction advisory lock by schema, applies migration 001, stages synthetic CV files, swaps only UPLOAD_DIR/clubflow and restores the prior directory if transaction work fails. Cleanup verifies exact app-owned child paths and rejects an existing symlink/non-directory. Unrelated UPLOAD_DIR content is preserved. Cross-resource crash-atomicity between PostgreSQL and disk is not claimed.

Ordinary start/restart does not seed, migrate or reset data/clock/files. Tests demonstrate double-seed equivalence, A04 removal, restoration of missing fixtures, preservation of unrelated files, changed-calendar fixtures and restart persistence. Full C1–C11 API persistence remains deferred.

## 5. Rules and checks

All rows distinguish foundation support from complete rule enforcement. Run npm test on the disposable test database to reproduce the named tests. Each test file provisions its own prerequisites; run the whole file rather than filtering a stateful seed test out of its sequence. The original checker requires stop/reseed/start before each contract file/check.

| ID | Enforcement/status | Exact test evidence | Current reproducible check |
|---|---|---|---|
| R1 | src/features/campaigns/{router,repository,validation}.mjs | R1 incomplete publication returns exact field errors and preserves the saved draft; valid publication control | npm test; fresh-seed 02 checker 9/9 strict values |
| R2 | Submission validation/storage API not done | None for R2 | Deferred; do not treat JSON parsing as upload validation |
| R3 | UNIQUE application constraint in migration 001; duplicate HTTP behavior not done | R3 schema rejects duplicate and cross-campaign applications while allowing incomplete and conflicting drafts | npm test; future duplicate POST must prove 409/A01 |
| R4 | Review API/private projection not done | None for R4 | Deferred |
| R5 | Scheduling algorithm not done | None for R5 | Deferred; seeded setup is supporting data |
| R6 | Conflict detection API not done; conflicting drafts representable | R3 schema rejects duplicate and cross-campaign applications while allowing incomplete and conflicting drafts | npm test supports representability only |
| R7 | Confirmation/lock API not done; ordinary startup persistence verified | R7 ordinary listener restart preserves controlled persisted data, workflow clock and PDF bytes | npm test supports persistence only |
| R8 | Assessment/results APIs not done; relational/uniqueness schema present | None for HTTP R8 | Deferred |
| S1 | Login repository binds email; validation refuses operator objects/unknown inputs; future lists pending | S1 injection strings and operator objects cannot sign in or alter the account table | npm test; successful POST login followed by attack probes below |
| S2 | env.mjs requires secret; HS256/signature/expiry controls; history audit completed within stated scope | S2 all five demo accounts receive correctly signed short-lived JWTs using actual time; S2 configuration accepts an explicit secret and refuses absent or blank JWT_SECRET | npm test; missing-secret command and audit below |
| S3 | No CORS grant; relative Vite proxy retained | S3 real login succeeds without granting an attacker Origin wildcard or reflected access | Successful POST login with Origin: http://attacker.example |
| S4 | Verified principal, role and owner helpers proven through harness HTTP; per-resource privacy not done | S4 JWT verification rejects tampered, unsigned, expired, wrong-key and wrong-algorithm tokens; S4 owner helper permits the verified owner and hides another applicants record | npm test; test-only protected routers, never production debug routes |
| S5 | Production upload validation/cleanup/read API not done; private seed PDF bytes verified | S5 seed creates real synthetic PDF structures with exact private metadata | npm test supports fixture validity only; no S5 upload PASS claimed |

Independently runnable foundation login check: stop the API, run seed, start it, then from root run:

```sh
node contract-check.mjs --repo . --only 01-auth.md
```

Standalone direct probes, after that same fresh-seed preparation, POST /api/auth/login with application/json:
- Allowed: {"email":"studenta@clubflow.test","password":"studenta-demo"} => 200 token/user.
- Unknown account or wrong password => identical 401 INVALID_CREDENTIALS, "Email or password is incorrect.", fields:{}.
- SQL string in password with the real email => 401; operator object as email/password => 400 field errors; no token or 500.
- Add role/userId or a query parameter => 400 field errors.
- Repeat allowed request with Origin: http://attacker.example => 200, neither wildcard nor reflected Access-Control-Allow-Origin.

All refusals use {error:{code,message,fields}}. Malformed JSON returns field-specific 400. Unknown routes return 404. Unexpected errors return the generic 500 without stack traces. JSON is limited to 100 KiB; that is not the future CV size limit.

From root, run the reproducible history/source pattern audit:

```sh
python checks/pa4/audit-secrets.py
```

The recorded scan covers every reachable commit and its objects plus the nonignored working tree, without printing matched values; exact counts are in the audit JSON. No private .env/marking.env path was found in any commit. Two regex candidates were reviewed as a variable assignment in the foundation test, not a literal credential. The public test-only key is intentionally not a real secret. Pattern coverage is documented; this is not an absolute guarantee against unknown secret formats.

To check missing-secret startup independently from server/, without auto-loading .env:

```sh
node --input-type=module -e "import {spawnSync} from 'node:child_process'; const env={...process.env}; delete env.JWT_SECRET; const r=spawnSync(process.execPath,['src/start.mjs'],{env,stdio:'inherit'}); process.exit(r.status ?? 1)"
```

Expected exit 1: Configuration error: JWT_SECRET is required. No listener starts.

## 6. Uploads

Local storage through UPLOAD_DIR is the approved choice; no object store or multipart library is selected/installed. The seed owns UPLOAD_DIR/clubflow, currently with generated keys seed/A01.pdf, seed/A02.pdf and seed/A03.pdf. Database metadata is 1,024 bytes, application/pdf and the table's display filenames. Each PDF was independently opened by pdftotext.

The app exposes no static uploads directory and no CV endpoint yet. Future writes belong to Thuý; protected reads belong to Tiến. Later uploads must enforce the %PDF- signature and <=5,242,880 bytes, generate safe keys, leave no rejected row/file, and serve application/pdf only after role/ownership/confirmed-assignment checks. Executive, owning Applicant, and confirmed assigned Interviewer are the eventual permitted readers. Notes must never enter Applicant/Interviewer projections.

## 7. Sign-in and token storage

POST /api/auth/login validates email/password, normalizes the email, queries with $1 binding and verifies the salted scrypt hash. Unknown accounts still perform password verification against a random non-account hash and receive the same refusal. Caller-selected role/identity is rejected.

Issued JWTs use HS256 and expire in **one hour**, using actual system time. Middleware verifies signature/algorithm/expiry and requires a known role, nonblank subject, integer issuance/expiry, no future issuance and lifetime <=24 hours. It rejects missing, malformed, unsigned, tampered, expired, wrong-key and wrong-algorithm tokens. There is no decode-only authentication or fallback key.

The retained frontend uses its existing shared auth context backed by sessionStorage. This limits persistence to the tab/session and survives reload; it remains JavaScript-accessible and needs XSS discipline. No second session system was introduced. Sign-out clears the client state; it does not revoke an already issued token. Real-backend 401 messaging and all role/record frontend flows still require integration checks.

## 8. Product-owner decisions

No product-owner post/link has been supplied; none is invented. The current [API policies](docs/api/README.md) and [historical integration record](docs/planning/CONTRACT-INTEGRATION.md) document team technical choices D2/D4–D7, not owner approvals. Current PA4 fresh-seed conventions supersede archived single-mock rehearsal instructions. D8 wording/clarification remains unresolved.

## 9. Not done

The 26 non-login endpoints, full R1–R8 and per-resource S1/S4/S5, production CV write/read, frontend C1–C11 integration, expired-session UX and rebuilt client/dist are not completed. No all-contract live PASS, private-note/CV privacy PASS or final score is claimed.

Linux Node 22 slim and CPU/RAM/process caps, enforced external network blocking, full marking/submission packaging and deployment remain unverified. The temporary officially checksummed Windows Node 22 test tool is ignored and is not a server dependency or runtime download requirement.

BACKEND's foundation evidence is current. Earlier preparation/static/mock reports remain historical. Root brief/AI log were left unchanged for this exchange at the user's request; a complete submission log must be reviewed separately. Old AI-log content remains archived by explicit user choice, differing from the rubric's earlier-entries-above wording. Self-assessment remains unscored.

See [handoff](docs/handoffs/pa4/FOUNDATION-HANDOFF.md) and [acceptance/commit review](checks/pa4/FOUNDATION-ACCEPTANCE.md). The user authorized separate preparation/implementation commits and publication of the current branch, excluding the personal foundation prompt. Actual publication is confirmed against the remote after push; no placeholder hash or fabricated success is claimed.

P06 evidence: [39/39 full suite](checks/pa4/thuy-p06-green.txt), [clean offline install](checks/pa4/thuy-p06-clean-install.txt), [39/39 clean-copy tests](checks/pa4/thuy-p06-clean-tests.txt), [strict fresh-seed campaigns checker](checks/pa4/thuy-p06-live-campaigns.txt). Campaign S1/S4 and prepared confirmation guards pass with allowed controls; full confirmation through My's API is deferred. Initial route-absence failures remain feature failures, not semantic security RED evidence. Busboy was approved for P08 on December 7; it is not installed.
