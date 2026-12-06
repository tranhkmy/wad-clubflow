# ClubFlow - Team AI Usage Log

Course: CSC13008. Repository: https://github.com/tranhkmy/wad-clubflow. Earlier milestone content is preserved in [archive/pa3/AI-LOG.md](archive/pa3/AI-LOG.md), with older PA2 records also in archive/pa2/. The user explicitly chose a PA4-only root log, differing from the rubric's earlier-entries-above requirement. Existing PA4 entries below are retained from the pre-cleanup file; they are not new checks.

## PA#4

### 2026-12-04 — Revise the PA4 API contracts

Tool: OpenCode, openai/gpt-6.2-sol
Request: Check whether the PA4 rubric requires a state matrix, remove its last brief/log entries if it does not, and carry out Step 2 of plan.md.
Changed: Removed the prior standalone matrix entries from brief.md and AI-LOG.md at the user's request. Updated docs/api/ and FRONTEND.md for fresh-seed execution, campaign draft and publication examples, R3, studentB/A03 and studentA/A04, and result/notification examples.
Rejected: Treating the optional matrix as a submission requirement or treating a static PASS as live PA4 verification.
Checks: node checks/pa4/static-contract-check.mjs --repo . passed (118 pairs, 27 endpoints); git diff --exit-code -- mock server/test showed no changes. No live checker run.

### 2026-12-06 — Specify the PA4 schema and seed

Tool: OpenCode, openai/gpt-6.2-sol
Request: Document the PostgreSQL 17 data model, starting fixtures, and seed/reset behavior as preparation for PA4.
Changed: Added BACKEND.md with proposed relationships, demo accounts, exact seed state, clock progression, and future verification steps for reseeding and ordinary restarts.
Rejected: Kept backend scaffolding, database setup, and live PA4 checks out of this documentation step.
Checks: Cross-checked the seed against the committed API examples; the static checker passed 118 pairs across 27 endpoints. No live API or database verification was run.

### 2026-12-06 — Prepare the repository for PA4

Tool: Codex.
Request: Read the supplied PA4 material, archive obsolete previous-milestone records, include the PA4 sources, and retain documentation formats. The user subsequently confirmed that the root log should contain PA4 only. Actual requests are in brief.md.
Changed: Preserved byte-identical snapshots and moved PA3-only plans, handoffs, rubric and checks into archive/pa3 with a SHA-256 manifest. Added the supplied PA4 rubric, latest final brief and requirements guide. Retained current client/dist, API contracts, mock reference, BACKEND design and existing PA4 evidence/requests/log entries. Updated active document links and repository rules; reset self-assessment content to a ten-row unscored PA4 template while retaining its format.
Rejected: Archiving shared React/current API resources or losing the existing PA4 contract/schema preparation. No backend implementation, tests-first history, teammate approval, PA5 requirements, final score, commit or push was invented. The explicit PA4-only root-log choice is recorded as a deviation from the rubric rather than described as compliant. No assertion, seed or endpoint example was weakened. The initial archive hash check caught an original-README/archive-guide naming collision; separated the filenames and recovered the original bytes, then verified 45/45 hashes.
Checks: Read the supplied rubric/brief and checker instructions; compared supplied checker hashes with root copies (identical) and detected the final-brief revision. Archive hash, source-preservation, active-link, static contract and diff checks are recorded in checks/pa4/REPOSITORY-PREPARATION.md with actual outcomes. No server/database/browser acceptance run was performed.

### 2026-12-06 — Create the PA4 planning prompt

Tool: Codex.
Request: Create the incremental PA4 planning file for My, Thuý and Tiến; actual request in brief.md.
Changed: Added docs/planning/PA4-PLAN-PROMPT.md with a scoped reusable prompt, inherited member split, allocation of all 27 endpoints, proposed choices, P00–P16 dependencies/exit gates, R1–R8/S1–S5 tests-first mapping, clean-copy rehearsal, submission and conditional PA4-to-PA5 archive transition. Added navigation and current-task context.
Rejected: No backend code, approvals, selected optional libraries, RED results, live passes, commits or PA5 requirements invented. Existing cleanup changes preserved; already-secure behavior must not be weakened to manufacture RED.
Checks: Read status, rules, current API index, frontend configuration, backend schema/seed design, old allocation and marking requirements. Checked plan links, 27-endpoint allocation, 13 R/S coverage rows, P00–P16 sequence, Markdown fences and diff whitespace. No server/database/browser tests run for this planning-only task.

### 2026-12-06 — Assign Thuý the shared backend lead

Tool: Codex.
Request: Transfer primary responsibility for the shared backend foundation to the user (Thuý); actual request in brief.md.
Changed: Updated PA4 plan and AGENTS.md to assign Thuý backend package/config/errors/auth/JWT, database/schema/seed/test foundation, shared security coordination, integration, rehearsal and documentation coordination. Transferred the login endpoint and S1 coordination/S2/S3 ownership consistently. Kept My's schedule/confirmation and inherited shared frontend files, and Tiến's feature responsibilities.
Rejected: No separate teammate approval or implementation claimed; no change to historical PA3 allocations, API definitions, tests, seed, client/mock code, commits or pushes.
Checks: Reviewed status and ownership references; checked step ownership, all 27 allocated endpoints, all 13 R/S rows, active document links and git diff whitespace. No runtime tests needed for this allocation edit.

### 2026-12-06 — Extract Thuý foundation sub-prompt

Tool: Codex.
Request: Extract the foundation scope from the PA4 plan into a separate sub-prompt; original request in brief.md.
Changed: Added docs/planning/PA4-THUY-FOUNDATION-PROMPT.md covering P00–P05 only, review/choices, Express/DB/schema/seed/auth/tests, meaningful RED/checkpoint/GREEN workflow, actual acceptance and a future teammate handoff. Linked it from the master plan and documentation map.
Rejected: No foundation code, domain endpoints, frontend/mock edits, automatic commits/pushes or fabricated execution logs. Test-only guarded routes are explicitly excluded from production; deferred endpoint/security checks are not claimed complete.
Checks: Reviewed current status/rules and P00–P05 allocation. Checked document links, scope/checkpoint boundaries, Markdown fences and diff whitespace. No implementation or runtime tests run for this prompt-writing task.

### 2026-12-06 — Begin Thuý's foundation execution: review and decision checkpoint

Tool: Codex.
Request: Execute P00–P05 from docs/planning/PA4-THUY-FOUNDATION-PROMPT.md as Thuý and document all actual requirements with polished, critical wording. Original invocation and both actual clarification answers are preserved in brief.md. The user approved pg, crypto.scrypt, jsonwebtoken, node:test/assert/fetch, manual validation and local UPLOAD_DIR seed storage, and confirmed no disposable test database is ready.
Changed: Recorded approved foundation choices and remaining prerequisites in BACKEND.md; appended the verbatim request, polished English interpretation and actual follow-ups to brief.md. Added checks/pa4/THUY-FOUNDATION-REVIEW.md and fresh static-check JSON with archive verification, current Git/environment findings, contract/seed boundaries, proposed file layout, safe DB setup instructions and the next test-first checkpoint.
Rejected: Did not infer package installation, DB credentials, teammate approval or commit permission from the approved choices. Preserved all pre-existing archive/planning changes, API examples, mock/client and historical evidence. Did not weaken PostgreSQL authentication, reset an existing DB, fabricate a RED result from absent infrastructure, or describe static coverage as a live Express/security pass.
Checks: Read repository rules, foundation/master prompts, supplied PDFs, current contracts, backend/frontend/checker documentation and historical ownership/integration records. Fresh static contract check PASS: 9 files, 118 pairs, 27 endpoints; 45/45 archive hashes match. PostgreSQL 17.12 responds to pg_isready on localhost:5432; psql read-only connection failed with "no password supplied", so DB access remains unverified. Node v24.17.0/npm 11.13.0 detected; Node 22 marking runtime not verified. Git source/test/contract and whitespace checks are recorded in the checkpoint report. No npm install/test, seed, live Express request, browser walk, full secret-history audit, commit or push was performed. Work stops at the P01 database prerequisite; no P03 RED/test-commit checkpoint is claimed.

### 2026-12-06 — Refine the PA4 brief into consistent English

Tool: Codex.
Request: Rewrite brief.md with more polished language and a consistent English voice. The user's actual wording was: "revise lại cái brief đi m sao mà viết straigth forward quá t kêu polish lại mà, cứ viết nghe cho nó hay hay và đồng nhất tiếng anh đi".
Changed: Reworked the full brief into chronological English restatements with consistent purpose, scope and decision language. Preserved the pre-edit request record in checks/pa4/brief-original-requests.txt and linked it from the brief. Added the current editorial request and labelled the rewritten brief as a translation/editorial restatement. Original wording referenced by earlier log entries is now available in that source record.
Rejected: Did not present rewritten prose as verbatim historical prompts, add approvals, revise technical requirements, or claim implementation progress. The explicit all-English revision supersedes the earlier verbatim-at-root convention for this brief; source wording remains preserved separately.
Checks: Reviewed current Git status and relevant diffs; checked the brief's chronology, request coverage, local links, Markdown structure and whitespace. Reviewed server/test, docs/api and mock diffs; no changes to their content were made by this task. Documentation-only edit; no runtime tests, commits or pushes.

### 2026-12-06 — Start P07 test-first work

Tool: OpenCode, openai/gpt-6.2-sol.
Request: Start P07 on `feat/tien-pa4` using the reviewed decisions and lecture specifications without waiting for separate team approval.
Changed: Added real HTTP setup/slot tests in `server/test/interview-setup.test.mjs`, clarified room availability for new slots in `docs/api/03-interview-setup.md`, and recorded baseline and RED evidence in `checks/pa4/TIEN-P07-RED.md`.
Rejected: Did not count a missing local configuration as a feature failure or treat confirmation fixtures as live P11 evidence. Implementation awaits the separately authorized RED checkpoint.
Checks: Verified branch/status and baseline diff. Static contract check passed before and after the changes (27 endpoints, 118 pairs). On disposable PostgreSQL 17.12 with Node 24.21.0, the configured baseline passed 25/25; after adding tests, the same 25 passed and all seven P07 tests failed on the expected missing-route 404. No commit or push.

### 2026-12-06 — Verify P07 and start P09 test-first work

Tool: OpenCode, openai/gpt-6.2-sol.
Request: Proceed with Executive screening and protected CV reads (P09).
Changed: Prepared seven real HTTP tests in `server/test/review-cv.test.mjs`. Recorded the baseline and RED results in `checks/pa4/TIEN-P09-RED.md`.
Rejected: Did not count missing-route failures as proof of privacy or marker-rule coverage. Schedule fixtures do not substitute for P11 confirmation, and seed PDFs do not substitute for P08 upload verification. P09 implementation awaits the authorized RED commit.
Checks: The P07 tests are unchanged since `685bcdc`. On disposable PostgreSQL 17.12 with Node 24.21.0, the baseline passed 32/32; after adding P09 tests, 32 passed and seven failed on the expected missing-route 404, with no skips or todos.

### 2026-12-06 — Commit the P09 checkpoint and implement screening and CV reads

Tool: OpenCode, openai/gpt-6.2-sol.
Request: Proceed with implement screening and CV reads.
Changed: implemented and mounted the four P09 routes, updated BACKEND.md, and recorded the verification in checks/pa4/TIEN-P09-GREEN.md.
Rejected: Did not count fixture confirmation or the seed PDF reads as integrated P11 or P08 upload coverage.
Checks: All 39 server tests passed with the checkpoint tests unchanged. The static checker passed. The live 04-applications checker passed 19/26 in default mode; the seven failures depend on P08 routes or the A04 record they create.

### 2026-12-06 — Test and implement P12 interviews and results

Tool: OpenCode, openai/gpt-6.2-sol.
Request: Implement P12 test-first using the interview and results contracts and persisted fixtures, and defer the handoff.
Changed: Added four real HTTP tests in `server/test/interviews-results.test.mjs` and committed RED as `9dc8147`. Implemented six Express routes for assigned interviews, assessments and Executive results, using stored interview IDs and the persisted workflow clock. Publication writes notifications atomically. Recorded the scope and results in `checks/pa4/TIEN-P12-RED.md` and `checks/pa4/TIEN-P12-GREEN.md`.
Rejected: Fixture-backed checks do not establish live P11 confirmation or Applicant-facing verification. The handoff was deferred.
Checks: On disposable PostgreSQL 17.12, `npm.cmd test` went from 39 passes and four expected missing-route failures to 43/43 passing with the checkpoint tests unchanged, no skips or todos. The static checker passed at 27 endpoints and 118 executable pairs.

### 2026-12-07 — Prepare scheduling tests and implementation

Tool: ChatGPT (Codex). Request: complete My's assigned PA4 tasks; provide separate patch checkpoints for manual commits.

Changed: wrote real HTTP R5/R6/R7 tests against independent PostgreSQL schemas, ran them before writing the schedule implementation, then implemented the five scheduling routes, database-backed draft/confirmation and atomic interview creation under the existing campaign lock. Reused the existing API response shape and updated the shared client to clear an invalid JWT session, including protected CV fetches.

Rejected: counting the initial 404 RED run as proof of specific overlap defects; modifying seed, contract or old tests to make the scheduling checker pass; claiming the unrelated APP-CLOSED example works before P08 is implemented.

Checks: 4 new RED tests failed on absent routes, 47/47 tests passed after implementation. Fresh-seed contract files 05, 06 and 07 passed 9/10, 19/19 and 24/24 respectively. Production build and JWT rotation/restart Chromium check passed. Verified no edits to existing tests, contract, schema or mock; evidence under checks/pa4/MY-P10-P11-GREEN.md. The user will create the actual Git commits.


### 2026-12-07 — Begin Thuý's domain continuation: P06 review and test checkpoint

Tool: Codex.
Request: Continue Thuý's remaining domain work after the published foundation: P06 campaigns; P08 submissions/uploads/own views; her locks and own result/notification projections in P11/P12; coordinated P13–P15 after dependencies. Start with P06 REVIEW and preserve the test-commit/GREEN gates and member ownership. The new request expressly resumes logging domain work while excluding earlier setup/foundation chat. Source wording is recorded in checks/pa4/THUY-DOMAIN-REQUEST-2026-12-07.txt and restated in brief.md.
Changed: Updated AGENTS.md to reflect the newly authorized scope. Added 14 real HTTP campaign tests and a frozen JSON oracle copied from four current contract examples. Added review/coverage boundaries and actual pre-implementation/baseline evidence under checks/pa4. Appended the new request in polished English to brief.md; no earlier excluded conversation was backfilled.
Rejected: Did not implement handlers before the required test commit; did not change contracts, canonical seed, released migration, foundation assertions, client/mock or other members' domains. Did not bypass draft/date constraints to manufacture a publication failure or classify missing-route failures as security proof. No new dependency, teammate approval, commit, push or completed future step was invented.
Checks: Entry worktree/index clean at f0672ff. Read rubric/brief, current campaign/shared contracts, plan/handoff and foundation limitations. Node22 syntax passed. Original foundation baseline: 25/25 PASS, exit 0. Campaign candidate: 14 FAIL, exit 1 because campaign routes are absent; successful campaign controls are not yet available, so no meaningful rule/security RED is claimed. The final candidate adds route-level tampered/expired JWT and reference-deletion coverage; original committed tests remain unchanged. The initial oracle-preparation regex error was corrected before running the actual candidate. Static contract check PASS: 9 files, 118 pairs, 27 endpoints (documentation only). Original test/helper and production/API/mock/client diffs are unchanged; candidate files were explicitly reviewed and the index is empty. Details are in checks/pa4/THUY-P06-CAMPAIGNS-CHECKPOINT.md. No live campaign checker or GREEN implementation run.

### 2026-12-07 ? Authorized P06 implementation and P08 test review

Tool: Codex.
Request: The user replied ?ok? to committing only the two P06 test/oracle files before implementation; later approved busboy for P08. Continue the already authorized domain scope while preserving member ownership and subsequent test-commit gates.
Changed: Created test-only commit e40ab40, then added campaign routes/repository/validation, app registration and migration 002 for editable ordering. Seed applies the new migration while retaining established fixtures. Updated BACKEND/handoff and retained actual verification in checks/pa4/THUY-P06-CAMPAIGNS-GREEN.md. The busboy approval is recorded; no multipart package is installed yet.
Rejected: No test/contract/checker weakening, released migration edit, teammate-domain implementation, implementation commit or push. Initial missing-route failures remain feature failures, not meaningful security RED. Prepared confirmation fixtures do not establish My's confirmation workflow. No earlier excluded foundation exchange was backfilled.
Checks: Campaign tests 14/14 PASS; full suite 39/39 PASS; clean npm ci --offline --ignore-scripts exit 0 and clean-copy Node22 suite 39/39 PASS. Fresh-seed 02 checker with strict values 9/9 PASS, exit 0. First checker launcher had the wrong tools/ path and is retained; corrected launcher reseeded. A validation-message difference observed on the first non-strict run was corrected in implementation. Original test/oracle, docs/api, mock/client and package/lockfile diffs remain empty. No complete PA4/integration pass claimed.

P08 continuation within this task: Prepared thirteen HTTP tests and a frozen current-contract oracle, plus a proposed CV storage handoff for Tien. Inspected busboy 1.6.0/streamsearch metadata without installing. Final candidate run: 13 FAIL, exit 1 at the missing own-read positive control; this is absent-feature evidence, not semantic security RED. Preserved the initial eleven-case run; completed additional lock/disconnect assertions and corrected a copied fixture variable before requesting the test commit. No P08 handler/dependency/contract or original assertion was changed. Details: checks/pa4/THUY-P08-SUBMISSION-CHECKPOINT.md.


### 2026-12-07 ? Merge teammate work and complete local PA4 integration

Tool: Codex.
Request: Complete the authorized work autonomously, retrieve both teammates' latest code, implement remaining functionality and merge the application. Original wording is preserved in checks/pa4/THUY-INTEGRATION-REQUESTS-2026-12-07.txt; brief.md contains a polished English restatement. This authorization covers necessary local test/implementation commits and merge, not remote publication or submission.
Changed: Preserved P06 as 5eeac4d, committed P08 tests at 6c15a20, fetched origin and merged main 3026872 (already containing both teammate tips) as dc26771. Preserved contributor records while resolving three document conflicts. Added P08 multipart/own views and caller-only confirmed result/notification projections using existing writers. Added real integration RED checkpoint 5d3caf0 and R6 value checkpoint e248eb5 before their corrections. Implementation 9921838 adds generated CV-key interoperability, common duplicate ID, frontend integration and rebuilt dist. Updated nine-section BACKEND, handoffs, README, rules, evidence and the unscored self-assessment.
Rejected: No test/contract/checker/seed weakening, teammate impersonation, duplicate writer/auth system, secret publication, history rewrite, remote push/PR or P16/PA5 packaging. Kept genuine rule RED distinct from missing-route failures. Did not claim hard resource caps, Linux, OS-level network isolation, strict PDF-body equality, product-owner wording approval or complete historical log compliance.
Checks: P08 13/13; first merged 77/77; final source-matched clean Node22 suite 78/78 in 140.8 seconds with one file worker and explicit concurrent-request coverage. npm ci --offline --ignore-scripts and client build passed. Eight independently seeded default contracts 118/118; final mode-aware run uses strict values except auth and binary-containing 04. Strict 04 retains its one bodyless-example/PDF-byte mismatch. Chromium built-client C1-C11/restart/session/layout 30/30, zero runtime exceptions; screenshot samples inspected. Preserved failed parallel clean run (76/78), missing-env invocation, browser harness retries and genuine integration/value REDs. Corrected unintended client Unicode decoding before final build. Original assertions/contracts/mock/checker unchanged; pattern audit found only existing test-variable candidates. Full commands/results/limits: checks/pa4/THUY-MERGED-ACCEPTANCE.md.
