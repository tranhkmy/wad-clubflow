# PA4 — Step-by-step planning prompt for My, Thuý and Tiến

Prepared December 6, 2026. Proposed execution plan, not implementation evidence or teammate approval. This request creates the plan only. Existing cleanup changes remain uncommitted; no pre-task commit is claimed. Deadline: **December 7, 2026, 22:00 Asia/Saigon**. PA5 requirements have not been supplied.

## 1. Using the plan

For shared foundation instructions, follow P00-P05 below and [the foundation handoff](../handoffs/pa4/FOUNDATION-HANDOFF.md). The extracted personal execution prompt is retained locally and is not part of the published checkout.

Work on one numbered step per request. For implementation steps, separate RED (write/run tests), the explicitly authorized test commit, and GREEN (implementation). Finish exit checks before dependent work. Independent team members can work after shared interfaces are ready; this human team allocation does not authorize an assistant to spawn agents.

Copy the master prompt, then append:

```text
Work as <My / Thuý / Tiến> on PA4 step <Pxx>, mode <REVIEW / RED / GREEN / VERIFY>.
Inspect prerequisites and existing work before editing. Perform only this step/mode.
Return changed files, actual commands/results, unresolved dependencies and next checkpoint.
Do not start the next step or commit unless explicitly authorized.
```

## 2. Master prompt for each task

```text
Read AGENTS.md; inspect git status and relevant diffs. Preserve teammate work and
existing archive/setup changes. Read the supplied PA4 rubric and final project brief,
docs/api/, BACKEND.md, FRONTEND.md and contract-check-README.md.

Build only the named step/mode. The contract is authoritative; implement Express in
server/ and PostgreSQL 17 through DATABASE_URL only. Keep React, BrowserRouter,
plain CSS, relative /api and existing shared auth. Optional packages/storage proposed
below are not approved until a real decision is recorded. No dependency requiring
install scripts or runtime downloads: marking uses npm ci --ignore-scripts, then offline.

Enforce R1–R8 and S1–S5 from the rubric on direct HTTP requests. One club, one active
campaign/date, existing rooms, separate A01/A02 applications. Verify JWT signature,
algorithm and expiry <=24 hours; hash passwords; role from verified token. Validate
body/path/query and return the documented error shape. Never disclose private notes,
other users' data or CVs. Never unrestricted cors(), request data interpolated into
queries, fallback JWT keys, secrets in Git, or refused uploads left stored.

RED: write real HTTP tests before implementing each rule. Include a permitted successful
request in negative security tests. A missing route/header or import/database failure
is not a meaningful rule-specific red. Capture actual failure and obtain explicit
authorization to commit the tests before GREEN. Do not introduce vulnerabilities to
manufacture red results; report already-green foundation behavior honestly.
GREEN: implement against the reviewed original tests. Never weaken an assertion, skip,
contract or seed merely to pass. Stop dependent work and explain genuine requirement
mismatches; corrections need explicit authorization, contract Changes and AI-log evidence.

Inspect git diff -- server/test and git diff -- docs/api mock after every task, including
untracked files. Original tests must run against final code. No fabricated history,
commits, approvals, product-owner posts, prompts or test results. No commit/amend/push/PR
without explicit authorization. Never invent a missing pre-task checkpoint afterwards.

Record the actual prompt in brief.md, one truthful entry under PA#4 in AI-LOG.md using
its existing fields, and commands/results in checks/pa4/. Update BACKEND/FRONTEND when
behavior changes. Root old log content is archived by explicit user choice; disclose
that difference from the rubric, rather than claiming compliance.

Done means actual exit checks pass, not files existing or static parsing passing.
Final checks: empty-database tests, repeatable seed, fresh seed per contract file and
BACKEND check, R/S HTTP requests, rebuilt-client C1–C11, restart persistence and clean-copy
marking rehearsal. Report failures and untested items. Stop after the named step.
```

## 3. Sources and starting state

Read [rules](../../AGENTS.md), [PA4 rubric](../assignment/PA4-rubric-express-back-end.pdf), [final brief](../assignment/ClubFlow-final-project-brief.pdf), [requirements guide](../assignment/PA4-REQUIREMENTS.md), [API index](../api/README.md), [backend design](../../BACKEND.md), [frontend record](../../FRONTEND.md), [checker README](../../contract-check-README.md), [old allocation](../../archive/pa3/docs/planning/TEAM-WORK.md) and [historical integration decisions](CONTRACT-INTEGRATION.md).

| Item | Actual status at plan creation |
|---|---|
| archive/pa3/ | Cleanup completed; 45 original files hash-checked. Do not repeat moves. |
| client/ and client/dist/ | Existing React app/build retained; currently described against mock. |
| docs/api/ | PA4 revision exists; static check: 118 paired examples, 27 endpoints. No live Express PASS. |
| BACKEND.md | PostgreSQL 17 schema/seed design and five-account table, not implementation. |
| checks/pa4/ | Existing preparation/static evidence; preserve historical limitations. |
| mock/ | Runnable frontend reference, not graded PA4 backend; differs from revised contract. |
| server/ | Absent. No implemented schema/seed/JWT/uploads/server HTTP suite. |
| Root logs/assessment | PA4-only content with retained formats; assessment unscored, not final zero claim. |

Recheck status each time. Current contracts supersede stale instructions in archived handoffs. Do not relabel historical PA3 passes as fresh PA4 evidence.

## 4. PA4 allocation — Thuý leads shared backend and integration

The user explicitly requested on December 6, 2026 that Thuý take primary responsibility for the shared backend foundation and integration. This supersedes the earlier proposal assigning that lead to My; it does not claim separate teammate approval. Existing feature domains remain with their owners. Thuý leads implementation and integration, while each member supplies and reviews their own resource work.

| Member | Backend ownership | Client ownership | Rule/security coordination |
|---|---|---|---|
| **My — Trần Hoàng Khánh My, 24127086** | Schedule generation/editing/confirmation; supports integration of that domain | app/shared/styles/auth/schedule; coordinate shared client changes with Thuý | R5/R6/R7; security of schedule routes |
| **Thuý — Nguyễn Trần Phương Thuý, 24127248** | Lead: Express/config/errors/backend auth, DB/schema/seed/test foundation, shared integration and rehearsal; campaigns/submission/own applications/uploads/notifications | campaign/applicant; overall integration with My on shared client files | R1/R2/R3/S5; S1 coordination, S2/S3, JWT; Applicant S4/R8 |
| **Tiến — Nguyễn Hoàng Tiến, 24127308** | Setup; Executive screening/private notes; protected CV read; assessments; Executive results/publication | interview-setup/review/interviewer/results | R4/R8; S4 coordination; setup for R5/R7 |

Shared-file rules:

- Thuý owns backend package/lockfile, app/router registration, config, shared auth/errors, schema/seed/migration ordering and test runner. My/Tiến provide domain requirements and route exports before integration. My retains inherited shared frontend files; coordinate cross-owner client changes with My rather than overwriting them.
- Thuý owns submission/own serialization; Tiến owns review/Executive serialization. Use separate modules; coordinate the shared 04 contract, not competing rewrites of one controller.
- Thuý writes/deletes CV files; Tiến authorizes/reads them. Agree internal storage key, media type, byte size and display filename; never expose private storage keys or notes.
- My creates confirmed interview references; Tiến consumes assigned/completed interviews; Thuý consumes own projections. Tiến publishes notifications transactionally; Thuý reads only the owner's results/notifications.
- Every owner tests security on their own routes. An S1/S4 coordinator does not replace local checks. All three provide actual BACKEND evidence and review shared changes.
- Separate branches/worktrees may help, but use separate disposable DBs/upload folders so one member's reseed does not reset another's tests. No branch merge or commit is authorized by this plan alone.

### Endpoint ownership — all 27

Abbreviations: C = /api/campaigns/:campaignId; A = /api/applications/:applicationId; I = /api/interviews/:interviewId. They are not new routes.

| Owner | Method/path group | Count |
|---|---|---:|
| Thuý | POST /api/auth/login | 1 |
| My | GET C/schedule; POST C/schedule/generate; POST C/schedule/validate; PUT C/schedule; POST C/schedule/confirm | 5 |
| Thuý | GET /api/campaigns/current; GET /api/campaigns/:campaignId; PUT /api/campaigns/current; POST C/publish | 4 |
| Thuý | GET /api/applications/mine; GET /api/applications/mine/:applicationId; POST C/applications | 3 |
| Thuý | GET /api/notifications/mine | 1 |
| Tiến | GET C/interview-setup; PUT C/interview-setup; GET C/interview-slots | 3 |
| Tiến | GET C/applications; GET A; PATCH A/review; GET A/cv | 4 |
| Tiến | GET /api/interviews/mine; GET I; PUT I/assessment | 3 |
| Tiến | GET C/results; PATCH A/result; POST C/results/publish | 3 |
| **Total** | Every indexed endpoint assigned | **27** |

## 5. P01 decisions — proposals, not approvals

| Decision | Proposed direction | Required resolution |
|---|---|---|
| DB | Existing PostgreSQL 17 design | Offline disposable DB, schema owner/order, DATABASE_URL only |
| Server | Express, JavaScript ESM | Compatible pinned dependency/lockfile; app factory separate from listener |
| Queries | pg with parameterized SQL | Approval; transaction/errors; allowlist identifiers |
| Passwords | Node crypto.scrypt; bcryptjs alternative | Approved hash/salt format and resource limits; no native bcrypt |
| JWT | An approved JWT library, e.g. jsonwebtoken | Explicit algorithm and <=24h expiry; no decode-only validation |
| Multipart | Approved streaming/limited parser, e.g. multer configuration | Cleanup on partial/refused requests; actual bytes checked |
| Storage | Local UPLOAD_DIR proposed for offline simplicity | Confirm local vs private S3-compatible bucket; bucket needs host/env/marking.env |
| Tests | node:test/assert, real HTTP with fetch, ephemeral port | Empty-DB helpers, deterministic isolation; no extra test library unless approved |
| Validation | Shared manual checks or one approved schema library | Types/unknown fields/path/query/limits and common error mapping |
| Token | Retain shared context/sessionStorage | Document rationale; logout and 401 clear stale session with message/return route |
| Product questions | Inherited decisions reviewed against rubric | Cite real owner posts; do not invent links or add excluded features |

Finalize the environment inventory: PORT=3001; placeholder DATABASE_URL and mandatory JWT_SECRET; existing APP_TODAY=2026-11-29T09:00:00+07:00; UPLOAD_DIR if local. CORS_ORIGIN only if needed (Vite proxy normally needs no CORS); object-store variables only if selected. One environment-reading module, no alternate hardcoded DB settings. Document every actual variable with safe examples; no working fallback secret.

## 6. Execution steps

For P03–P12, apply the master RED/checkpoint/GREEN cycle separately to each rule/resource. Do not combine all tests and implementation in one commit. Each exit gate requires genuine results; completion is not prefilled.

### P00 — Verify archive and baseline

**Owner:** Thuý coordinates, all review. **Mode:** REVIEW. **Depends:** none.

Review current status and [cleanup evidence](../../checks/pa4/REPOSITORY-PREPARATION.md); verify the archive manifest and links. Preserve reused client/dist, API and existing PA4 design/log/evidence. Do not move them into archive or repeat completed cleanup. Root log is PA4-only by user instruction, a disclosed rubric difference.

**Exit:** archive/baseline verified; uncommitted cleanup identified separately from future server work. No automatic commit.

### P01 — Agree choices, allocation and interfaces

**Owner:** Thuý coordinates; My/Tiến review. **Mode:** REVIEW. **Depends:** P00.

Resolve section 5 and module/migration ownership. Agree principal/error, application projections, CV storage/read, setup/schedule, interview references and publication/notification interfaces. Reconcile old D2–D8 notes with current PA4 contract; actual choices go in BACKEND/brief. No fabricated member approval.

**Exit:** library/storage/env choices recorded and DB/test setup feasible. Pending decisions block dependent implementation only; unrelated review can proceed.

### P02 — Audit current contract and seed design

**Owner:** every resource owner, Thuý reconciles index. **Mode:** REVIEW. **Depends:** P01.

Audit all 27 endpoints for fields/types/limits, role/record checks, errors and fresh-seed prerequisites. Reuse the existing 118 example pairs. Check studentB/A03, next A04, note privacy and workflow clock. If a real amendment is needed, change contract first, append dated Changes including prerequisites, review and obtain explicit contract-commit authorization before code.

**Exit:** static check passes, standalone per-file sequences understood, owner questions listed. A static PASS is not live verification.

### P03 — Server and test foundation

**Owner:** Thuý; My/Tiến review domain interfaces. **Mode:** RED then GREEN. **Depends:** P01/P02 and required authorized contract checkpoint.

Create approved package/lockfile, app factory/listener, shared config/errors, parameterized DB wrapper and real HTTP harness on an ephemeral port. Tests provision their own schema/data on empty DB, close listeners/pools/files and leave no processes. Cover malformed JSON/error envelope/unknown API route and startup/config. Keep business routes out of this step. Put missing-secret/S2 and CORS/S3 tests before their relevant foundation behavior; do not install insecure temporary defaults.

Infrastructure import failures are not R/S meaningful RED. Already-secure baseline behavior must not be deliberately weakened to create a failure; record that limitation honestly.

**Exit:** npm ci --ignore-scripts, minimal npm test, clean process exit and listener/config checks work offline, without install-script/native/downloaded-engine requirements.

Suggested layout, not files already implemented:

```text
server/package.json, package-lock.json, .env.example
server/src/app.mjs, start.mjs
server/src/config/, db/, middleware/, shared/
server/src/features/auth/, campaigns/, submissions/, own-applications/
server/src/features/interview-setup/, review/, cvs/, schedule/, interviews/
server/src/features/results/, notifications/
server/db/       schema/migrations/seed
server/test/     real HTTP tests and isolated helpers
```

### P04 — Schema and repeatable seed

**Owner:** Thuý implements/integrates schema and seed; My/Tiến provide constraints. **Mode:** RED then GREEN. **Depends:** P03.

Test empty schema, repeated seed, fixtures/hash-only users, relationship/uniqueness constraints, file metadata and restart persistence. Implement existing BACKEND design. Five accounts, studentA's A01/A02 and studentB's rejected A03; next application/CV A04/cv-A04. A01 private note exactly `Relevant writing experience.` Seed valid renderable synthetic PDFs with documented metadata, complete setup and no schedule/interviews/assessments/decisions/notifications.

Use DATABASE_URL only. Drafts can be incomplete; draft assignments can conflict for later diagnosis. Seed resets only app-owned demo data/files, never unrelated uploads. Startup never seeds. Persist the APP_TODAY-derived workflow clock separately from real JWT time.

**Exit:** empty DB and double-seed succeed; credentials/state/IDs deterministic; restart without seed preserves created data/files/clock. Future authorized CV reads verify fixture rendering. Schema constraints alone do not prove API R3/R7/R8.

### P05 — Authentication and shared security

**Owner:** Thuý. **Mode:** RED then GREEN. **Depends:** P03/P04.

Implement 01-auth: five valid logins, same unknown-account/wrong-password response, hashes, verified signed JWT and <=24h expiry, role from token. Test absent/expired/tampered/unsigned/wrong-key tokens through real protected endpoints as they become available, with a successful authorized request in the same scenario; a missing-route 404 is not auth evidence.

Lead S1 login injection, S2 missing-secret startup/history audit and S3 attacker Origin/no wildcard/reflection. No request-body role, fallback secret or unconditional cors(). If S2/S3 already covered securely in P03, preserve original evidence rather than invent another red phase.

**Exit:** fresh-seed 01 examples and attacks pass; required config fails clearly; middleware proven on valid and forbidden HTTP calls. Hand principal/error helpers to My/Tiến and domain modules; S1/S4 continue per route.

### P06 — Campaigns and publication (R1)

**Owner:** Thuý. **Mode:** RED then GREEN. **Depends:** P04/P05.

Implement all four 02 endpoints: draft save/read, public visibility, preview data and publish. R1 checks required fields, types, date ordering, quotas and invalid publish leaving draft unchanged; valid publish succeeds. Preserve established position/application references on unconfirmed published-to-draft edits. Cover Executive writes and eventual R7 lock in P11.

**Exit:** standalone fresh-seed 02 and R1 pass; real draft/publication behavior supports C1/C3. Note current API-only no-campaign creation and assess client gap in P13, rather than assuming mock had it.

### P07 — Interview setup and shared slots

**Owner:** Tiến. **Mode:** RED then GREEN. **Depends:** P04/P05.

Implement 03: existing rooms/interviewers, qualifications/availability, one date/window and one 15/20/30-minute duration. Reject wrong-role and invalid room/person/position/slot references; referenced slot/date/duration changes return documented 409 without migration. No room creation. Hand agreed slot/availability lookups to Thuý/My; final confirmation lock tested in P11.

**Exit:** fresh-seed 03, successful configuration, field validation and invalid-reference checks pass. Slot IDs and qualifications consistent across submission/schedule.

### P08 — Submission, own views and upload write (R2/R3/S5)

**Owner:** Thuý; Tiến reviews CV interface. **Mode:** RED then GREEN per rule. **Depends:** P04–P07 or reviewed stable seeded setup.

Implement 04 submission/own sections. R2 validates contacts, <=300 words, club slots, open campaign, PDF signature and <=5 MB, leaving no row/file on refusal. R3 duplicate Content returns 409/A01; another position creates separate A04; A02 stays independent. Enforce uniqueness under concurrent requests and contract closed/locked precedence. Caller cannot set owner/status/role via unknown fields.

S5: limit+one byte, HTML named cv.pdf/application/pdf, real PDF named ../../index.js, generated safe key, private storage and no partial files after validation/DB/disconnect failures. Own lists/details reveal no foreign owner/note/private key/unpublished result. Later schedule/result projections integrate in P11/P12.

**Exit:** relevant 04 and R2/R3/S5 pass; verify actual DB/file bytes and cleanup, not statuses only. Hand open/delete/metadata interface to Tiến.

### P09 — Screening, private notes and CV read (R4/S4)

**Owner:** Tiến; Thuý coordinates 04/storage DTOs. **Mode:** RED then GREEN. **Depends:** P05/P08.

Implement Executive list/detail/review and protected CV. R4 modifies A01 and its note only, leaving A02 unchanged. Use authorized API records for counts/review data. Executive and owning Applicant can open the PDF; Interviewer only after confirmed assignment. No-token, studentB-to-A01 and wrong-interviewer requests fail; include successful own/assigned controls. studentA cannot review.

CV bytes are application/pdf, never exposed by a public static upload path. Inspect complete allowed responses for exact private-note text, including nested lists. Coordinate post-confirmation/post-assessment S4 coverage in P12.

**Exit:** entire 04 passes fresh-seed; R4 and current CV/ownership tests pass; note in Executive responses only. Clearly list later-state S4 tests awaiting P11/P12.

### P10 — Draft scheduling and revalidation (R5/R6)

**Owner:** My; Tiến supplies setup, Thuý availability. **Mode:** RED then GREEN separately per rule. **Depends:** P06–P09.

R5 generates for Shortlisted only, using submittedAt/id order, chronological slots, interviewer ID then room ID. Respect qualification, both parties' and room availability, campaign date and duration. Unplaceable applications stay Unassigned with reasons, never automatically rejected. Persist successful contract lifecycle closure/clock changes only as specified.

R6 rechecks every edit/save: A01/A02 at 09:00–09:20 both identify each other; separately test shared interviewer and room. Adjacent half-open intervals are not conflicts. Check invalid qualification, availability, references/date/duration too. Draft conflicts remain editable/stored for diagnosis rather than being prevented by a blanket overlap constraint.

**Exit:** generation/edit/validate examples and separate R5/R6 tests pass; precise reasons, genuine affected assignments and DB-derived counts. Confirmation waits for P11.

### P11 — Confirmation gates and locks (R7)

**Owner:** My coordinates; Thuý/Tiến enforce locks in their mutations. **Mode:** RED then GREEN. **Depends:** P10.

Test open campaign, unreviewed applications, missing/invalid shortlist placements and conflicts: 409 with affected applications/reasons. Resolve through API and confirm a valid schedule. Then attempt campaign/setup/submission/review/schedule edits and regeneration; enforce persisted locks. Assessment/result writes remain permitted under their rules. Match documented repeated-confirmation behavior.

Validate prerequisites and create confirmed interview references atomically; concurrent edits/confirmation must not leave invalid confirmed records. Locks and interviews survive restart. Expose only each caller's own confirmed projections; no new public reset/clock/lock endpoint.

**Exit:** full 05 and original R7 tests pass fresh-seed; cross-owner locks verified; confirmed interviews/reasons/persistence handed to Tiến/Thuý.

### P12 — Assessments, results, notifications and privacy (R8/S4)

**Owner:** Tiến leads; Thuý owns notifications/own projections. **Mode:** RED then GREEN. **Depends:** P11.

Assigned Interviewer only, after confirmation/completion; valid first assessment, wrong-owner/early refusals, identical retry and different second assessment per contract. Validate recommendation/notes. Executive decides Pass/Fail per application; rejected A03 needs a decision without interview/assessment. Missing decisions/assessments block publication; unpublished results remain private.

Publish decisions/notifications transactionally, with no duplicate notifications on retry and no decision edits after publication. Implement own notifications/results. Run S4 over EVERY permitted GET for studentA/int-content/int-comms in seed, post-confirmation and post-assessment states, plus own post-publication results; inspect whole responses for A01's exact screening note. studentB cannot access A01 throughout. Recheck S1 across each documented input/filter/search/sort; do not add unnecessary query features to create an attack surface.

**Exit:** 06/07/08 each pass independently from fresh seed with their own API preconditions; R8 and full S4 pass; notifications/results persist without note/foreign-data leakage.

### P13 — Integrate React C1–C11 on Express

**Owner:** Thuý leads overall integration/build; each member updates their inherited client folders, with My responsible for shared client auth/API/router changes. **Mode:** reproduce then fix/VERIFY. **Depends:** P06–P12.

Stop mock; run Express on 3001 behind existing dev/preview proxy. Keep relative /api, shared bearer auth and protected CV fetch. Fix real integration gaps, including C3 draft/save/publish and duplicate 409 opening the existing application; do not change API/seed to imitate mock quirks.

Test stale token by changing JWT_SECRET and restarting without reseed: 401 displays a message, clears/refuses stale session and redirects to sign-in with suitable return path. Show field errors, Unassigned reasons, conflict counterparts and confirmation blockers; preserve form values. Walk all five accounts and visitor C1–C11, direct URLs/reload/Back/wrong role/not-found. Check loading/retry/empty and 360/768/1280/semantics for affected screens. Rebuild dist; preview with local proxy and external network blocked.

**Exit:** recorded built-client C1–C11 on Express, private PDFs, invalidated JWT and restart-without-seed persistence of rows/files/clock/results. No hidden mock or external asset dependency.

### P14 — Rehearse exactly how marking runs

**Owner:** Thuý runs integration/rehearsal; My/Tiến provide and verify domain evidence. **Mode:** VERIFY. **Depends:** P12/P13.

Use a disposable clean copy retaining .git and dist, disposable DB/upload directory; do not destroy active work. Node 22 slim, PostgreSQL 17, one CPU, 1 GB, <=256 processes, offline except selected object-store host. No reliance on team's docker-compose/cloud DB/CDN/postinstall. Delete dependencies only inside the verified rehearsal copy.

1. In server/, npm ci --ignore-scripts; copy .env.example to untracked .env and set PORT=3001, marking DATABASE_URL and random JWT_SECRET. Other variables keep examples.
2. npm test against an empty database; tests provision their data and finish <=5 minutes. Server answers within 30 seconds on all interfaces.
3. On another empty DB, seed/start. **Stop/reseed/restart before EACH contract file**, then run the supplied checker with --repo ., --only <file.md>, --base http://localhost:3001. Include executable index examples if present. Record each file and value notes; do not run the stateful files with one shared seed.
4. Reset again before EACH BACKEND R/S check. Every check creates nonseed prerequisites through the API. Send direct attacks/invalid/foreign requests and positive controls.
5. Serve rebuilt client/dist locally with /api proxy, external network blocked. Repeat C1–C11 and ordinary restart without seed.
6. Search every branch/commit for secrets without copying secret values into logs. Verify missing-secret startup. Report leaks and arrange rotation/remediation, never silently rewrite history or claim S2 clean.
7. Run original committed R/S test-file versions against final code in an isolated review checkout, not by overwriting active tests. Audit assertions; no skip/only/todo. Genuine rule changes need dated contract/log evidence. Never manufacture earlier RED history.

**Exit:** genuine passing commands/results under checks/pa4, or precise failing reproductions and not-done items. Static parsing and mock results cannot satisfy this gate.

### P15 — Documentation, assessment and submission review

**Owner:** Thuý coordinates; each member provides their evidence. **Mode:** REVIEW/VERIFY. **Depends:** P14.

Complete nine English BACKEND sections: Team; How to run/database/version/every env variable; Demo accounts; Data model; Rules and checks (all 13 IDs with enforcement file, exact test name and independent API prerequisites/requests); Uploads; Sign-in/token storage rationale; cited Product-owner decisions; Not done. Document A01 note text and S2 history/startup commands. No invented citations or external-notification claims.

Keep actual requests chronologically in brief and one honest task entry per request under PA#4. Record real corrections/checks, never fabricate mistakes for marks or replace history with polished planned prompts. Keep self-assessment format and ten weights 15/15/10/5/10/15/10/5/10/5. Claim only evidence-backed marks; template zero is not a final score. Disclose the user-chosen root-log-history difference from rubric.

Prepare ONE repository-folder zip, including hidden .git, fresh client/dist, server source/schema/tests/lockfile and required docs. Exclude every node_modules, server/.env and uploaded files wherever stored. Verify archive inventory and exclusions. Object-store marking.env goes beside zip, never Git/inside zip. Filename: 24127086-24127248-24127308_<actual-total>.zip; one member submits from their student email. Packaging/submission/commit need corresponding explicit requests; this plan does not perform them.

**Exit:** inventory verified, total matches evidence/table/name, not-done checks honest. No PA4 archive transition before submission review is finished.

### P16 — Future PA4 archive transition before PA5

**Owner:** Thuý coordinates; all preserve reusable work. **Mode:** future REVIEW. **Depends:** PA4 completion/submission actually established, PA5 materials supplied and transition requested.

Snapshot PA4 plan, rubric, brief, AI-log content, assessment, BACKEND/run notes and evidence under archive/pa4 with original-byte hashes. Preserve Git history and exact historical contents. Keep root AI-log/assessment formats, replace only milestone content as requested. Retain server/client/current contracts/schema/migrations and shared final brief if PA5 needs them. Classify obsolete artifacts only after reading PA5 rubric, repair links and verify preservation. Do not archive PA4 or invent a PA5 plan now.

**Exit:** preserved PA4 record and PA5 root content tied to actual new requirements, no relabelled historical results.

## 7. Rule/security coverage checklist

These are proposed English test names, not files/tests already written. Real tests send HTTP requests, include appropriate positive controls, and examine stored state/files as well as responses. Owners also test every endpoint's missing/wrong/bounded fields, malformed JSON, unknown IDs, roles and unknown-key injection.

| ID | Lead / reviewer | Proposed test name and evidence |
|---|---|---|
| R1 | Thuý / My | R1 invalid publication returns field errors and preserves draft; valid publish succeeds |
| R2 | Thuý / Tiến | R2 refused application stores neither record nor CV; boundaries/slots/closed state and success |
| R3 | Thuý / My | R3 duplicate Content returns A01 and another position creates A04; uniqueness and A02 unchanged |
| R4 | Tiến / Thuý | R4 review of A01 leaves A02 and its note unchanged; persisted comparison |
| R5 | My / Tiến | R5 first available qualified slot interviewer and room are selected; Unassigned reasons |
| R6 | My / Thuý | R6 actual applicant interviewer and room overlaps identify affected assignments; adjacency valid |
| R7 | My / both | R7 confirmation checks all prerequisites and persists locks; valid confirm and every blocked mutation |
| R8 | Tiến / Thuý | R8 assigned assessment and publication expose only own results/notifications; retries and A03 |
| S1 | Thuý coordinates / every owner | S1 malicious login and documented query inputs cannot bypass access; bound-query code review |
| S2 | Thuý / My and Tiến | S2 missing JWT secret prevents startup; valid startup and all-history secret review, no artificial secret |
| S3 | Thuý / Tiến | S3 attacker Origin receives no wildcard/reflection; real successful endpoint control |
| S4 | Tiến coordinates / both | S4 foreign records/CVs/private notes remain inaccessible in every workflow phase; exhaustive GET projections |
| S5 | Thuý / Tiến | S5 oversized/forged/traversal uploads leave only safe authorized PDFs; bytes/cleanup/private read |

## 8. Step handoff template

```text
Step / member / mode:
Prerequisites actually verified:
Changed files and purpose:
Original tests and meaningful RED evidence:
Authorized checkpoint commit, or no commit and why:
Commands run and actual results:
Review of server/test, docs/api, mock and untracked changes:
Rejected change/correction and check that caught it:
BACKEND/FRONTEND/brief/AI-log evidence updated:
Remaining blocked or untested requirements:
Next eligible step (do not execute yet):
```

Never treat a named coordinator, a filled template, a folder or this proposed plan as proof of completed work.
