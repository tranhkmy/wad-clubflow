# ClubFlow PA4 backend

Status, December 7, 2026: all 27 contracted endpoints are present after integrating My and Tien from origin/main (3026872) with Thuy's campaign, submission and own-view work. The original default checker answered 118/118 examples on independently seeded files. Final verification and remaining environmental limits are recorded in [integration evidence](checks/pa4/THUY-MERGED-ACCEPTANCE.md). This is local integration, not a claim of publication or submission.

## 1. Team

| Member | Student ID | Responsibility |
|---|---|---|
| Trần Hoàng Khánh My | 24127086 | Scheduling/confirmation and shared frontend auth/API/router |
| Nguyễn Trần Phương Thuý | 24127248 | Shared backend/schema/auth/test and integration lead; campaigns, submission, own views and notifications |
| Nguyễn Hoàng Tiến | 24127308 | Setup, screening/private notes/CV reads, assessments and Executive results/publication |

The merge preserves teammate commits and tests. Thuy's integration fixes do not imply authorship of their implementations. See [plan](docs/planning/PA4-PLAN-PROMPT.md), [foundation handoff](docs/handoffs/pa4/FOUNDATION-HANDOFF.md) and [integration handoff](docs/handoffs/pa4/INTEGRATION-HANDOFF.md).

## 2. How to run

Use Node 22+ and PostgreSQL 17. Actual local verification uses Node 22.23.5 Windows and PostgreSQL 17.12; Linux slim and marking resource caps have not been reproduced.

From server/:

```sh
npm ci --ignore-scripts
# New checkout: copy .env.example to .env, then configure local values.
npm run seed
npm start
# Separate disposable test DB configured through .env.test:
npm test
```

On Windows use npm.cmd if execution policy blocks npm.ps1. Preserve existing environment files. DATABASE_URL must point to your own disposable database for seed/test; do not reset teammate data. Seed explicitly resets demo data and private files. Startup only starts the app; it never reseeds or migrates. Migration 002 requires explicit seed on this disposable checkout; a non-reset upgrade CLI has not been supplied.

| Environment variable | Use |
|---|---|
| DATABASE_URL | Required, only database locator; PostgreSQL connection URL |
| JWT_SECRET | Required nonblank secret; absence stops startup; no fallback |
| PORT | Integer 1..65535, default 3001; binds all interfaces |
| APP_TODAY | Required offset timestamp; initializes persisted workflow time; example 2026-11-29T09:00:00+07:00 |
| UPLOAD_DIR | Required private local storage root outside server/src; resolved relative to server/ |

Only src/config/env.mjs reads environment variables. Node CLI loads optional .env and .env.test (test overrides). Externally supplied values take precedence. No cloud DB, CORS_ORIGIN, object store or other runtime variables are used. The Vite dev/preview proxy forwards relative /api to localhost:3001; no unrestricted CORS middleware.

Dependencies are pinned Express 5.3.0, pg 8.23.1, jsonwebtoken 9.0.3 and user-approved busboy 1.6.0. Node provides scrypt, tests and fetch. Installation uses no lifecycle scripts; runtime needs no external network or downloaded engine. npm test uses one file worker for the one-CPU target; explicit concurrent-submission requests still run concurrently within their test. Clean offline install and actual final results are linked in the acceptance report.

## 3. Demo accounts

Public course fixtures only; all stored passwords are salted scrypt hashes.

| Name in examples | Role | E-mail | Password |
|---|---|---|---|
| exec | Executive | exec@clubflow.test | exec-demo |
| studentA | Applicant | studenta@clubflow.test | studenta-demo |
| studentB | Applicant | studentb@clubflow.test | studentb-demo |
| int-content | Interviewer | int-content@clubflow.test | int-content-demo |
| int-comms | Interviewer | int-comms@clubflow.test | int-comms-demo |

## 4. Data model and seed

The app owns PostgreSQL schema clubflow. Released migration 001 defines clubs/users; campaigns/departments/positions; setups/slots/rooms/availability; applications/availability/CVs; schedules/assignments/interviews; assessments/decisions/publications/notifications; workflow clock and ID counters. Migration 002 adds persisted editable department/position ordering. Both are recorded in schema_migrations and applied by explicit seed; 001 is unchanged.

Fresh seed: CF-2026-01 published/open, Tech & Media Club, Content quota 3, Communications quota 3, Design quota 2. A01/A02 belong to studentA, submitted for Content/Communications; A03 belongs to studentB, rejected for Design. Next independent Design submission is A04/cv-A04. A01's exact Executive-only note is `Relevant writing experience.` A02/A03 notes are empty. No initial schedule/interview/assessment/decision/publication/notification exists.

Setup: December 1, 2026, 09:00-10:00, 20-minute slots slot-0900/0920/0940; R01/R02 and both interviewers available. int-content qualifies for Content/Design; int-comms for Communications. Applicant slots are 09:00/09:20. Seed creates valid 1,024-byte synthetic PDFs. Repeated explicit seed restores the same logical fixture and private seed-owned files.

APP_TODAY anchors the fixture calendar; the normal example opens November 20 and advertises November 30 closure. D2 closure is persisted on schedule generation, not inferred from closesAt. Generation advances workflow to November 30 18:00; confirmation records that instant then advances to December 1 10:00; publication records 10:05. Read projections use persisted time. JWTs always use actual time. Current draft creation works on the documented no-campaign initial fixture; it does not create club/setup resources.

Mutations hold the shared campaign row lock through their transaction, including submission's lifecycle recheck, so generation/confirmation and writes coordinate. Campaign draft/publication also serialize creation. Values are SQL-bound; dynamic identifiers are internal allowlisted schema/table names. Composite FKs enforce club/campaign relations; a unique constraint enforces one application per owner/position/campaign. Draft scheduling deliberately permits stored conflicts for API diagnosis.

## 5. Rules, tests and direct requests

Each marking check/file must independently stop, seed and restart. Run the original checker from root separately for 01 through 08, using --only <file>; prerequisites are requests inside that file. Never run all files consecutively on one seed. All 118 examples passed the original default checker in the first merged rehearsal; value notes were inspected and are documented, not silently treated as strict equality.

| Rule | Enforcement files under server/src | Tests under server/test | Direct request/control |
|---|---|---|---|
| R1 | features/campaigns/validation.mjs, repository.mjs | campaigns.test.mjs | PUT /api/campaigns/current incomplete draft; POST /api/campaigns/CF-2026-01/publish -> field 400/readback; repair/publish -> 200; contract 02 |
| R2 | features/applications/multipart.mjs, repository.mjs | applications.test.mjs | Valid Design multipart -> 201/A04; malformed contacts/301 words/slots -> 400; contract 04 |
| R3 | applications/repository.mjs, migration 001 | applications.test.mjs | Open duplicate Content -> 409/A01 unchanged; Design -> separate A04; concurrent Design -> one 201/one 409 |
| R4 | features/application-review/repository.mjs | review-cv.test.mjs | PATCH /api/applications/A01/review, then read A01/A02; no cross-record mutation; contract 04 |
| R5 | features/scheduling/model.mjs, repository.mjs | schedule-r5.test.mjs | API shortlist A01/A02 then POST /api/campaigns/CF-2026-01/schedule/generate; contract 05 |
| R6 | features/scheduling/model.mjs | schedule-r6.test.mjs, schedule-contract-values.test.mjs | Validate overlapping A01/A02 -> conflicts on both; adjacent slots pass; contract 05 |
| R7 | scheduling/repository.mjs; db/campaign-lock.mjs; all mutation repositories | schedule-r7.test.mjs, thuy-integration.test.mjs, applications.test.mjs | API confirmation after screening/generation; mutations then 409; prepared guard fixtures labelled separately |
| R8 | features/interview-results/repository.mjs | interviews-results.test.mjs, thuy-integration.test.mjs | Confirm, assess I01/I02, decide each application, publish; repeat stable; contracts 06/07/08 |
| S1 | all validation/repositories; parameterized queries | security.test.mjs, campaigns.test.mjs, applications.test.mjs | Valid reads/write controls, then injection IDs/operator objects/unsupported query fields -> refusal |
| S2 | features/auth/router.mjs, shared/passwords.mjs | auth.test.mjs | All five logins -> signed tokens; wrong/unknown credentials identical 401 |
| S3 | config/env.mjs, middleware/auth.mjs, shared/errors.mjs | foundation.test.mjs, auth.test.mjs, security.test.mjs | Missing secret stops startup; malformed JSON -> 400; unexpected error -> safe 500; no fallback/stack |
| S4 | middleware/auth.mjs; owner/assigned/publication-filtered repositories | review-cv.test.mjs, interviews-results.test.mjs, thuy-integration.test.mjs | Owner/assigned CV succeeds; foreign/no-token fails; own decisions hidden before publication |
| S5 | applications/multipart.mjs, router.mjs; application-review/cv-file.mjs | applications.test.mjs, thuy-integration.test.mjs | Real PDF accepted; HTML/misnamed/limit+one rejected with unchanged DB/files; DB refusal/disconnect cleanup |

From server/, npm test runs all committed original and added assertions. Test fixtures create random schemas and OS-temp directories, then dispose only their own targets. Full API-based integration covers confirmation and publication without replacing either teammate writer. Separate old prepared-state tests remain unit guards, not fake workflow proof. Test checkpoint history: foundation ee2709e/597d2cd/be3f170/fffaf7a; campaigns e40ab40; submissions 6c15a20; own/CV/notifications 5d3caf0; schedule value correction e248eb5. Initial missing-route/import failures remain feature/scaffold failures, not meaningful security RED. Genuine generated-key/projection/value failures are retained.

For every independent BACKEND request check, reseed/restart and create its own API prerequisites as in server/test and its corresponding contract. The original checker itself is unchanged. [Acceptance](checks/pa4/THUY-MERGED-ACCEPTANCE.md) gives exact commands, counts, original-test diff reviews and failure limitations.

## 6. Uploads

User approved local UPLOAD_DIR and busboy. Multipart is bounded in memory to one <=5,242,880-byte file, typed/allowlisted scalar fields and bounded part counts. Validate nonempty .pdf/application/pdf, the actual %PDF- bytes, contacts, <=300 words and unique existing slots. Refusals are field-specific. Closed/locked state is checked before parsing/duplicates and again under the write lock. Only accepted writes allocate IDs. Duplicate is 409 APPLICATION_EXISTS with error.applicationId and fields.positionId; no overwrite or counter advance.

New keys are generated clubflow/cv/<UUID>.pdf under UPLOAD_DIR, unrelated to original filename. The writer refuses symlink directories, opens exclusively with private permissions, writes before DB commit and deletes only its own new file on rollback/abort. DB row, CV metadata, slots and counter changes share one transaction. It does not delete a committed file on response disconnect. Seed keys seed/A01.pdf remain supported relative to UPLOAD_DIR/clubflow; the protected reader also accepts new root-relative clubflow/... keys. This integration is tested with successful legacy and generated-key reads.

Tien's existing reader authorizes Executive / owning Applicant / confirmed assigned Interviewer before opening the file. It returns application/pdf, nosniff, private/no-store and a sanitized display filename. There is no public static upload URL. Applicant/Interviewer DTOs never include reviewer notes, storage paths, assessments from another caller or unpublished decisions. Notifications join publication and ownership; repeating Tien's publication writer creates no duplicates.

## 7. Sign-in and token storage

Login normalizes email, binds SQL and verifies salted crypto.scrypt hashes; unknown-account and wrong-password replies are identical. HS256 tokens expire in one hour. Middleware verifies signature, algorithm, expiry and valid role/subject/iat/exp with lifetime <=24h; demo time cannot extend JWT validity. Missing JWT_SECRET is a clear startup error. Roles/ownership come from verified identity and DB relations, never body fields.

The existing shared React auth context uses sessionStorage: survives reload in the tab/session, remains JavaScript-accessible and requires XSS discipline. No duplicate auth system. A backend 401 clears only the matching old session and requests sign-in; re-login uses safe role-specific return routes. Client uses relative /api and the existing helper. Sign-out clears client storage but does not revoke issued JWTs.

## 8. Product-owner decisions

No product-owner post/link has been supplied and none is invented. D2/D3 and related policies are recorded team technical choices. Notification wording remains pending owner review (D8); implementation matches the agreed current contract. See docs/api/README.md and docs/planning/CONTRACT-INTEGRATION.md. Current fresh-seed conventions supersede archived PA3 mock rehearsal instructions.

## 9. Remaining limits

No P16/PA5, packaging, submission, deployment or new remote push is included. Linux node:22-slim, enforced 1 CPU/1 GB/256-process limits and server-level external-network blocking have not been reproduced. Local runtime/tests use only PostgreSQL, files and loopback. Browser interception is separately documented; it is not OS-level network isolation.

A separate non-reset upgrade command is pending; explicit seed is suitable only for the disposable demo. Automated secret/history scan is pattern-based, not an absolute guarantee. Self-assessment remains an evidence-updated unscored template; no final score is fabricated. Root AI log intentionally preserves PA4 only with earlier logs archived, differing from the rubric's historical-log placement. Previously excluded setup/foundation chat remains excluded; new domain/integration requests are logged. See the acceptance report for final browser/clean-install results and all retained failed attempts.
