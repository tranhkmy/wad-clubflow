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
| R1 | validators/campaigns.mjs, repository.mjs; shared/validation.mjs | R1 incomplete publication returns exact field errors and preserves the saved draft; R1 NUL campaign and nested text fields return validation errors without changing a published campaign ([campaigns.test.mjs](server/test/campaigns.test.mjs); [nul-validation.test.mjs](server/test/nul-validation.test.mjs)) | PUT current incomplete draft; POST publish -> 400/readback; repair -> 200; contract 02 |
| R2 | services/submission.mjs, repository.mjs | R2 missing malformed and unknown fields are refused before an open duplicate with no mutation ([applications.test.mjs](server/test/applications.test.mjs)) | Valid Design multipart -> 201/A04; invalid contacts/301 words/slots -> field 400; contract 04 |
| R3 | repositories/applications-repository.mjs; migration 001 | R3 duplicate Content returns A01 without overwriting records files or ID counters; R3 concurrent submissions create one record and private file and both refer to the same A04 ([applications.test.mjs](server/test/applications.test.mjs)) | Duplicate Content -> 409/A01; Design -> independent A04; concurrent Design -> one 201/one 409 |
| R4 | repositories/application-review-repository.mjs | R4 switching A01 screening status or clearing its note preserves the A02 application ([review-cv.test.mjs](server/test/review-cv.test.mjs)) | PATCH A01 review; GET A01/A02 -> only A01 changes; contract 04 |
| R5 | services/scheduling.mjs, repository.mjs | R5 generate only shortlisted applications using qualified non-overlapping first available placements; R5 unplaceable shortlisted application remains unassigned with reason ([schedule-r5.test.mjs](server/test/schedule-r5.test.mjs)) | API shortlist A01/A02 then POST schedule/generate; contract 05 |
| R6 | services/scheduling.mjs | R6 validation detects applicant, room and interviewer overlaps and permits adjacent slots ([schedule-r6.test.mjs](server/test/schedule-r6.test.mjs)) | Validate overlapping A01/A02 -> both conflicts; adjacent slots pass; contract 05 |
| R7 | repositories/scheduling-repository.mjs; db/campaign-lock.mjs; mutation repositories | R7 confirmation checks closure, review and assignments, persists interviews and locks mutations ([schedule-r7.test.mjs](server/test/schedule-r7.test.mjs)) | API shortlist/generate/confirm then mutations -> 409; contract 05; integration tests cover real API flow |
| R8 | repositories/interview-results-repository.mjs; repositories/applications-repository.mjs | R8 publication is atomic across readiness refusals, duplicate requests and recipient-scoped notifications ([interviews-results.test.mjs](server/test/interviews-results.test.mjs)) | Confirm; assess I01/I02; decide each application; publish; repeat -> stable; contracts 06/07/08 |
| S1 | parameterized repositories; shared/validation.mjs and input validators | S1 injection strings and operator objects cannot sign in or alter the account table; S1 NUL login input is rejected with a field error after a valid login control ([auth.test.mjs](server/test/auth.test.mjs); [nul-validation.test.mjs](server/test/nul-validation.test.mjs)) | Valid login/read controls; injection/operators/NUL -> safe refusal, no data mutation |
| S2 | config/env.mjs; startup; repository history | S2 configuration accepts an explicit secret and refuses absent or blank JWT_SECRET ([foundation.test.mjs](server/test/foundation.test.mjs)) | Run history/source audit and explicit missing-secret startup command below; no listener/fallback |
| S3 | app.mjs - no CORS grants | S3 real login succeeds without granting an attacker Origin wildcard or reflected access ([auth.test.mjs](server/test/auth.test.mjs)) | POST login with Origin: http://attacker.example -> 200 with neither wildcard nor echoed ACAO |
| S4 | middleware/auth.mjs; owner/assigned/publication-filtered repositories | S4 CV reads return the exact PDF only to Executive, owner or confirmed assigned interviewer; S4 own reads reveal only confirmed interviews and atomically published decisions using real workflow APIs ([review-cv.test.mjs](server/test/review-cv.test.mjs); [thuy-integration.test.mjs](server/test/thuy-integration.test.mjs)) | Owner/assigned GET CV -> 200; foreign/no-token refused; private notes and unpublished decisions excluded |
| S5 | services/submission.mjs, router.mjs; application-review/cv-file.mjs | S5 byte-valid PDF is accepted independently of filename and MIME: ../../index.js / application/pdf; S5 database refusal rolls back new application metadata counters availability and uploaded bytes ([applications.test.mjs](server/test/applications.test.mjs)) | Real PDF traversal name -> generated private key; HTML/limit+one -> 400/no stored residue; protected read -> application/pdf |

From server/, npm test runs all committed original and added assertions. Test fixtures create random schemas and OS-temp directories, then dispose only their own targets. Full API-based integration covers confirmation and publication without replacing either teammate writer. Separate old prepared-state tests remain unit guards, not fake workflow proof. Test checkpoint history: foundation ee2709e/597d2cd/be3f170/fffaf7a; campaigns e40ab40; submissions 6c15a20; own/CV/notifications 5d3caf0; schedule value correction e248eb5. Initial missing-route/import failures remain feature/scaffold failures, not meaningful security RED. Genuine generated-key/projection/value failures are retained.

For every independent BACKEND request check, reseed/restart and create its own API prerequisites as in server/test and its corresponding contract. The original checker itself is unchanged. [Acceptance](checks/pa4/THUY-MERGED-ACCEPTANCE.md) gives exact commands, counts, original-test diff reviews and failure limitations.

### Independently repeatable security checks

From root, search the complete local Git history and nonignored tree:

```sh
python checks/pa4/audit-secrets.py
```

This pattern audit prints metadata without matched values. Its legacy output path is checks/pa4/thuy-foundation-secret-audit.json; preserve the historical artifact when saving a new run. Inspect candidates and every branch rather than equating a clean pattern scan with an absolute guarantee.

From server/, test startup without loading .env, retaining all other inherited environment settings:

```sh
node --env-file-if-exists=.env --input-type=module -e "import {spawnSync} from 'node:child_process'; const env={...process.env}; delete env.JWT_SECRET; const r=spawnSync(process.execPath,['src/start.mjs'],{env,encoding:'utf8'}); console.log(r.stderr); if(r.status!==1 || !r.stderr.includes('JWT_SECRET is required')) process.exit(1)"
```

The child stops with the clear missing-secret error and starts no listener. For S3, create a fresh seed/listener, POST a valid demo login with Origin: http://attacker.example and verify 200 with no Access-Control-Allow-Origin header. auth.test.mjs contains this exact successful HTTP control. These are the rubric's S2 (secrets/startup) and S3 (CORS), distinct from JWT/password criterion 5.

For each rule row, the linked test file contains the exact request body and creates its isolated fresh schema/fixture, including API prerequisites. Run a single file from server/ with node --env-file-if-exists=.env --env-file-if-exists=.env.test --test --test-concurrency=1 test/<file>.mjs. Manual contract checks still stop/reseed/restart before every file/check as described above.

## 6. Uploads

User approved local UPLOAD_DIR and busboy. Multipart is bounded in memory to one <=5,242,880-byte file, typed/allowlisted scalar fields and bounded part counts. Validate a nonempty file by its actual %PDF- bytes, contacts, <=300 words and unique existing slots. Refusals are field-specific. Closed/locked state is checked before parsing/duplicates and again under the write lock. Only accepted writes allocate IDs. Duplicate is 409 APPLICATION_EXISTS with error.applicationId and fields.positionId; no overwrite or counter advance.

New keys are generated clubflow/cv/<UUID>.pdf under UPLOAD_DIR, unrelated to original filename. The writer refuses symlink directories, opens exclusively with private permissions, writes before DB commit and deletes only its own new file on rollback/abort. DB row, CV metadata, slots and counter changes share one transaction. It does not delete a committed file on response disconnect. Seed keys seed/A01.pdf remain supported relative to UPLOAD_DIR/clubflow; the protected reader also accepts new root-relative clubflow/... keys. This integration is tested with successful legacy and generated-key reads.

Tien's existing reader authorizes Executive / owning Applicant / confirmed assigned Interviewer before opening the file. It returns application/pdf, nosniff, private/no-store and a sanitized display filename. There is no public static upload URL. Applicant/Interviewer DTOs never include reviewer notes, storage paths, assessments from another caller or unpublished decisions. Notifications join publication and ownership; repeating Tien's publication writer creates no duplicates.

## 7. Sign-in and token storage

Login normalizes email, binds SQL and verifies salted crypto.scrypt hashes; unknown-account and wrong-password replies are identical. HS256 tokens expire in one hour. Middleware verifies signature, algorithm, expiry and valid role/subject/iat/exp with lifetime <=24h; demo time cannot extend JWT validity. Missing JWT_SECRET is a clear startup error. Roles/ownership come from verified identity and DB relations, never body fields.

The existing shared React auth context uses sessionStorage: survives reload in the tab/session, remains JavaScript-accessible and requires XSS discipline. No duplicate auth system. A backend 401 clears only the matching old session and requests sign-in; re-login uses safe role-specific return routes. Client uses relative /api and the existing helper. Sign-out clears client storage but does not revoke issued JWTs.

## 8. Product-owner decisions

No product-owner post/link has been supplied and none is invented. D2/D3 and related policies are recorded team technical choices. Notification wording remains pending owner review (D8); implementation matches the agreed current contract. See docs/api/README.md and docs/planning/CONTRACT-INTEGRATION.md. Current fresh-seed conventions supersede archived PA3 mock rehearsal instructions.

## 9. Remaining limits

The earlier PA4 acceptance did not cover PA5, packaging, submission, deployment or later remote publication; current PA5/source/package evidence is in HARNESS.md. This PA6 cleanup does not publish or submit a build. Linux node:22-slim, enforced 1 CPU/1 GB/256-process limits and server-level external-network blocking have not been reproduced. Local runtime/tests use only PostgreSQL, files and loopback. Browser interception is separately documented; it is not OS-level network isolation.

A separate non-reset upgrade command is pending; explicit seed is suitable only for the disposable demo. Automated secret/history scan is pattern-based, not an absolute guarantee. The self-assessment is scored against the current source/test/evidence state; see SELF_ASSESSMENT_REPORT.md for the dated claim and deductions. Root AI log now restores the existing PA2/PA3 entries above PA4, with original archives unchanged. Foundation completion is identified by its actual later recording date; unavailable setup dialogue is not invented. New domain/integration tasks are logged. See the acceptance report for final browser/clean-install results and all retained failed attempts.

December 7 remediation verification: [84/84 clean tests, 118 live examples and 41 browser checks](checks/pa4/THUY-REMEDIATION-ACCEPTANCE.md) apply to implementation 77d9988. The official S5 correction is recorded in contract 04 and checkpoint 7539e47; NUL JSON/IDs and valid PDF name/MIME handling are now verified. Current self-assessment is 93/100 with documentation/history deductions retained. This supersedes earlier validation/upload-gap and unscored/pending statements for the corrected implementation only.

Documentation synchronization after the requested main pull: the active SELF_ASSESSMENT_REPORT.md is main's PA4 94/100 claim at 92e698a. The earlier local 96/100 draft and both pre-resolution log/assessment variants are preserved under archive/pa4/pull-preservation/; neither is a PA5 score. Restored task inputs and historical logs remain available for evidence review, without a new runtime claim. See plan.md for PA5 preparation and checks/pa4/AI-LOG-COVERAGE-REVIEW.json for the earlier restoration review.

## PA6 organization update - December 15, 2026

Source modules now use routes/, controllers/, repositories/, services/ and validators/. The request/transaction logic and interfaces are retained; original PA4 checks refer to their historical paths. See docs/api-architecture.md for the current module map.

## PA6 selective FitLife adaptation - December 15, 2026

Schema upgrades now have an explicit command: `npm run db:migrate` from root (or `npm --prefix server run migrate`). It applies pending existing versions without seeding/truncating application tables or writing upload files. See [database migration/seed guide](server/db/README.md). Ordinary startup still does neither. The explicit disposable development seed continues to hash passwords, reset the same fixture records and safely stage/restore synthetic CVs, sharing its version-aware migration helper within the existing transaction. No SQL migration, endpoint, payload, business rule or authorization model changed.

The FitLife reference's separate migration/seed responsibilities are adopted without moving the required `server/db/` paths or switching PostgreSQL. Transactional workflow/ownership SQL remains in the current repositories; pure scheduling/private-file helpers remain services. A pass-through service layer or database-stored-procedure rewrite would add no required behavior here. Local validation is recorded in [the adaptation review](checks/pa6/fitlife-adaptation/review.md).

## Profile/demo seed update - December 15, 2026

The existing five-account synthetic seed was migrated/applied to a newly created isolated local demo database. It supplies the published/open campaign, departments/positions/quotas/requirements, three separate applications and synthetic PDFs, two rooms and three interview slots. It intentionally starts without schedules, assessments or published results, which are created through the required workflow. The previous configured DB/CV store was left intact; local private configuration now selects the new demo target and private upload directory. See checks/pa6/profile-seed/review.md for the exact sanitized record and why a separate target was used.
