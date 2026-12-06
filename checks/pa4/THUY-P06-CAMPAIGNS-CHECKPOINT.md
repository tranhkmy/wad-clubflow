# Thuý P06 — Campaign Review and HTTP Test Checkpoint

Date: December 7, 2026 (Asia/Saigon). Execution slice: REVIEW and pre-implementation tests only. The wider user request covers Thuý's remaining domains; it does not mark them completed or authorize commits/pushes.

## Entry state and authority

The task started with a clean working tree/index at published foundation commit f0672ff, following preparation commit d35f473 and the four genuine foundation test checkpoints. No P06 test commit exists. No pre-task/history checkpoint was manufactured.

The new user request explicitly authorizes P06/P08, Thuý's portions of P11/P12 and coordinated P13-P15 after their prerequisites. It supersedes the prior foundation-only stop-before-P06 boundary. My/Tiến ownership remains unchanged. P16/PA5, packaging/submission and commit/amend/push/PR still need separate authorization.

Read the supplied rubric/brief and current campaign contract, shared conventions, plan, foundation handoff, backend/frontend notes, checker guidance and prior evidence. Historical mock/static/foundation results remain distinct from P06 runtime acceptance.

## Contract review and decisions

P06 is four existing endpoints: public/current read, Executive campaign read, current draft create/save, and publication. Existing four named request/answer examples are frozen in the JSON oracle; no endpoint/example/requirement was amended.

- Reuse existing config, DB/transaction, JWT/principal/error and HTTP/DB/file harness interfaces. No new package or environment variable is required for P06.
- Published/open seed CF-2026-01 and its complete setup/A01-A03 are prerequisites, not proof that campaign handlers exist.
- Valid unconfirmed save changes a published campaign to draft; only Executive sees a draft; an optional supplied bearer token must be valid.
- Drafts permit blank required text/null dates/null quotas. Missing keys, wrong types, unknown/read-only fields, invalid/duplicate IDs and invalid non-null dates/quotas must be rejected before storage.
- Publication validates the saved draft, returns the documented field envelope and preserves its data on refusal. The complete successful publication is included as a control.
- Invalid references use the documented 400 validation shape. Removing referenced positions/departments must not silently delete applications/setup; tests require atomic refusal with collection-specific fields.
- Existing IDs/references remain stable; new department/position IDs are server generated. An isolated initial no-campaign fixture exercises 201 creation and later 200 updates as explicitly described by 02.
- The serialized campaign/array order must serve the contract examples and retained edits consistently. If implementation needs persistent ordering, add a reviewed migration rather than rewriting released migration 001 or weakening the seed.

### Date-validation boundary

The current contract already refuses reversed non-null dates at PUT; migration 001 also enforces opens_at < closes_at. The test therefore requires 400 at draft save and an unchanged saved draft. It does not bypass the database or loosen PUT just to manufacture an invalid stored date range.

Publication tests use reachable incomplete drafts (blank text/null required values), exact documented name/quota errors and valid-publication controls. No claim is made that a publication-level reversed-date state was created through the API. A genuinely required contract change to allow another scenario would need explicit correction/commit authorization first.

### Prepared-state boundaries

The no-campaign case, closed/draft-schedule case and consistent confirmed-schedule case use separately prepared states in the harness-owned schema. This is fixture setup, not a production reset/clock route or a change to canonical seed.

The confirmed fixture includes reviewed A01/A02, rejected A03, closed campaign, qualified/available interviewers/room/slots, nonoverlapping assignments and matching interviews. Its test covers campaign mutation guards only. It does not prove My's confirmation API, R5/R6/R7 workflow gates or cross-resource locks.

Full confirmation prerequisites must later be created through My/Tiến's actual APIs for the P11/marking checks. Whole-response Applicant/Interviewer privacy across later workflow states remains part of P12; the current campaign tests establish only their scoped projections/authority.

## Exact test-only commit candidate

1. server/test/campaigns.test.mjs
2. server/test/fixtures/campaign-contract.json

The JSON contains literal data captured from CAM-READ-PUBLIC, CAM-SAVE, CAM-SAVE-INCOMPLETE and CAM-PUBLISH-INCOMPLETE. Its source hash uses UTF-8/LF normalization. It is a frozen pre-implementation oracle, not an alternate contract or runtime parser that automatically rewrites expectations from the implementation.

Fourteen HTTP cases cover:
- Exact public/Executive projections, allowed signed-in public readers and no private note.
- Exact incomplete-publication errors, read-back/DB persistence and a successful repaired publication.
- Draft/public visibility changes and application/setup/slot/availability preservation.
- All required publication fields, strict save types/dates/quotas, unknown/read-only fields, invalid/duplicate IDs and reference deletion.
- Stable server-generated IDs and isolated no-current-campaign creation.
- Missing/malformed/tampered/expired token refusal and wrong-role denial on every protected campaign method, with allowed controls.
- Path/query injection and unknown-resource behavior without mutation or 500.
- Malformed JSON/bodyless-action validation.
- Persisted closure/clock and prepared confirmed-state guards, within the limitations above.

Each case uses an isolated generated schema/temp storage through the existing fixture helper. The test modules and production code that were already committed remain unchanged. No skip/only/todo is introduced.

## Commands and actual results

- Node 22 syntax check: pass.
- Node22 static contract checker: PASS, 9 files/118 request-answer pairs/27 indexed endpoints; [JSON](thuy-p06-static-contract.json). This sends no live API requests.
- Final diff review: all original tests/helper and server/src, server/db, package/lockfile, docs/api, mock/client unchanged; untracked candidate files explicitly reviewed; index empty.
- Original foundation files only: **25/25 PASS**, exit 0, about 21 seconds; [baseline output](thuy-p06-foundation-baseline.txt).
- Final P06 candidate: **0/14 PASS, 14 FAIL**, exit 1, about 31 seconds; [actual output](thuy-p06-before-implementation.txt).
- Earlier pre-commit candidate output is preserved in [initial run](thuy-p06-before-implementation-initial.txt); the final candidate adds per-route JWT and reference-deletion assertions without removing prior assertions.
- Most current failures stop at allowed campaign GET controls: actual 404 versus required 200. The no-campaign case also receives the generic missing-route message rather than the campaign resource error.
- The full discovered suite contains the new pending cases and is therefore not GREEN. The 25/25 count refers only to the unchanged implemented foundation slice.

These are absent-feature/scaffold failures, **not meaningful R1/S1/S4/R7 rule/security RED proof**. The negative checks cannot be credited until their campaign success controls work. No temporary insecure implementation was introduced to fabricate a failure.

The first oracle-extraction attempt had an overescaped preparation regex and created no test file; it was corrected before the test runs above. That tooling error is not a backend test result.

No live 02 checker, campaign implementation, frontend integration, dist rebuild, multipart installation or other-member handler was run/created. Static parsing is separately labelled documentation verification.

## Changed groups and original-test review

Test-only group: the two paths above.

Documentation/evidence group: AGENTS.md scope update, brief.md new polished English request entry, one AI-LOG task entry, the actual request wording file, this report, and actual test/static outputs. Earlier excluded setup/foundation chat is not backfilled.

Review git diff -- server/test and the two untracked candidate files. Original foundation test files/helper, server/src, server/db, package/lockfile, docs/api, mock and client remain unchanged. No API Changes entry is appropriate because no contract edit occurred.

## Remaining dependencies and next action

P06 has no missing library/DB prerequisite. It is blocked for implementation only by the required explicit test-commit gate. Proposed implementation is a modular campaign router/repository/validation/projection using the existing registration and shared resources; no second auth or workflow clock.

Request authorization to commit only the two candidate test/data files. After that real checkpoint, implement the smallest P06 behavior against those original assertions, run the full suite and fresh-seed 02 checker, inspect differences/value notes and report GREEN or precise remaining failures. An implementation commit/push still needs its own explicit request.

P08 multipart choice remains deferred until that step. Genuine confirmation, review/CV/result/notification writer and full client/rehearsal dependencies remain with the named owners. Do not implement those domains to bypass a blocker or claim all remaining PA4 work complete.
