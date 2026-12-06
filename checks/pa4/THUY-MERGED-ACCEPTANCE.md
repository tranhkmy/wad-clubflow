# PA4 local merge and acceptance

December 7, 2026. Scope: retrieve My/Tien work, preserve it, complete missing Thuy domains and integrate the real API/client through P15. No P16/PA5, packaging, submission, PR or new remote push is included. The [polished root brief](../../brief.md) records the authorization; separately stored original-request copies were later removed at the user's instruction.

## Git state and scope

Started at e40ab40 with reviewed P06 implementation/documents and P08 test candidates uncommitted. Fetched origin. Both teammate branch tips were already ancestors of origin/main 3026872; integrated that branch rather than duplicating their implementations. Three content conflicts (AI-LOG, brief, BACKEND) were resolved by retaining both contributor records and updating the current run guide. App registration merged both route groups.

| Commit | Actual purpose |
|---|---|
| e40ab40 | Earlier explicitly approved P06 tests only |
| 5eeac4d | Preserve verified P06 implementation and its review evidence |
| 6c15a20 | P08 submission/ownership/upload tests before implementation |
| dc26771 | Merge origin/main, preserving My/Tien commits |
| 5d3caf0 | Real CV-key/own-projection/notification integration RED checkpoint |
| e248eb5 | Real R6 conflict reason value RED checkpoint |
| 9921838 | Complete and integrate backend, client and rebuilt dist |

The user's autonomous instruction authorized the necessary local checkpoints/implementation commits and merge. No contributor was impersonated and no earlier checkpoint was manufactured. The final documentation commit follows these recorded implementation commits. No remote publication of the new work is claimed.

New production code: server/src/features/applications/{multipart,repository,router}.mjs; app registration; approved busboy package/lockfile; explicit APPLICATION_EXISTS applicationId in the common error serializer. It implements submission, caller-filtered own reads and notifications. Own interviews/results are projected only after confirmation/publication. Tien's writer remains the sole publisher/notification creator.

Integration fixes: protected CV reader accepts both seeded and newly generated keys; scheduling conflict reason matches the existing null example while conflicts carry details; client enables contract-permitted unconfirmed campaign edits, opens authorized own CVs and offers duplicate navigation without clearing input. Shared API change only retains the documented applicationId. All use the existing auth/session/proxy. npm test limits file workers to one without removing concurrency inside the race test.

## Actual verification

PostgreSQL 17.12, official checksummed local Node 22.23.5 Windows tool, local Chromium and built Vite preview. Normal environment remains ignored; credentials/URLs/JWTs are not published in evidence.

| Check | Result / evidence |
|---|---|
| First merged workspace suite | 77/77, exit 0, before adding the R6 value regression; [output](thuy-merged-green.txt) |
| P08 HTTP tests | 13/13, exit 0; [output](thuy-p08-first-implementation.txt) |
| Final clean install | npm ci --offline --ignore-scripts, exit 0; [output](thuy-merged-clean-install.txt) |
| Final clean Node22 suite | 78/78, no skipped/only/todo, exit 0, 140.8 seconds; [output](thuy-merged-clean-tests.txt) |
| All runtime/DB/test/helper source | Byte-equivalent after newline normalization to the final passing clean copy |
| Contracts | 118/118 in eight independently seeded/restarted files; [mode-aware summary](thuy-merged-contract-summary.json) |
| Built client | npm run build, exit 0; [output](thuy-merged-client-build.txt); existing React Router directive warnings retained |
| C1-C11/restart/session/browser layouts | 30/30 harness checks, no runtime exceptions; [JSON](thuy-merged-browser.json) |
| Secret/history pattern scan | No private env path or literal secret finding; two existing test-variable assignment candidates reviewed; [metadata](thuy-merged-secret-audit.json) |

Exact clean command, from the isolated source/package/test copy (no env/upload/node_modules copied):

```sh
npm ci --offline --ignore-scripts
node --env-file=../../server/.env --env-file=../../server/.env.test --test --test-concurrency=1
```

From root, repeat the per-file checker on a dedicated disposable demo database:

```sh
node --env-file-if-exists=server/.env checks/pa4/run-merged-contracts.mjs
```

The script explicitly seeds and starts/stops the production listener before EACH selected file. It creates prerequisites through that file's API examples and leaves the supplied checker unmodified. It defaults auth and applications, using strict values for the other resources. Exact per-file final counts: 01 3/3, 02 9/9, 03 14/14, 04 26/26, 05 10/10, 06 19/19, 07 24/24, 08 13/13.

Auth's illustrative token differs from an actual short-lived JWT; retained notes redact complete and checker-truncated values. The correct protected PDF returns bytes while the 04 example documents no text body: default 04 passes, strict 04 reports that PDF as its sole mismatch (25/26, exit 1). [Strict artifact](thuy-merged-04-strict.txt) is retained. No PDF was emptied, test changed or contract weakened to obtain a strict pass. The first default run's R6 null/string reason notes led to a real test-first implementation correction; [initial 05](thuy-merged-05-initial.txt), [RED](thuy-schedule-value-red.txt), and final strict 05 show the progression. All other non-auth resources now pass strict values.

## Browser evidence and boundaries

From root on Windows with Chrome installed:

```sh
node --env-file-if-exists=server/.env checks/pa4/run-merged-browser.mjs
```

This uses real rebuilt client/dist through Vite preview with a local API proxy, real Express and the disposable PostgreSQL database. It seeds once for the integrated walk. Browser interception refuses external origins; runtime exceptions and API status/path metadata are recorded without tokens. Screenshots under screenshots/merged-* cover public campaign, own A04, campaign editor, confirmed schedule and notifications at 360/1280 widths as applicable. Actual visual inspection included own A04 mobile and confirmed schedule desktop. Screenshots capture the viewport, not every lower section or every possible screen/layout state.

C1 public campaign; C2 sign-in; C3 draft save/publication; C4 existing setup save; C5 missing-file validation and actual multipart A04; C6 own list/detail/CV and duplicate-to-A01 navigation; C7 independently shortlist A01/A02 and reject A04; C8/C9 UI generation/confirmation and locked editor; C10 assigned CV/assessments; C11 decisions/publication/own notifications and private result views. StudentB's foreign A01 read is hidden. Restart without seed preserves publication and A04; changing the signing key rejects the old browser session, clears storage and requests sign-in. This is an invalidated-key session test; genuine expired JWTs are separately covered by original HTTP tests, not claimed as browser wall-clock waiting.

## Failures preserved and corrected

- Initial P08 failures stop at missing own-read controls; feature absence only. Genuine later integration REDs include allowed legacy CV read then failed new-key read, confirmed own interview missing, and absent notifications; [RED](thuy-integration-red.txt).
- First clean run while other verification ran concurrently: 76/78, two 500 responses; [output](thuy-merged-clean-tests-parallel-first.txt). A specific root cause was not proven and is not invented. One test-file worker is appropriate to the marking target; every original assertion plus the explicit concurrent-submission test passes in the final 78-case clean run within five minutes.
- A clean npm test invocation without any external env file predictably failed required configuration; [output](thuy-merged-clean-tests-missing-env.txt). Corrected command references existing ignored env files without copying secrets into the clean source.
- Browser attempts retained: [wrong Sign-in link](thuy-merged-browser-first.json), [diagnostic retry](thuy-merged-browser-second.json), [profile lock](thuy-merged-browser-launch-error.json), [premature loading assertion](thuy-merged-browser-loading-race.json), [screenshot timeout](thuy-merged-browser-screenshot-timeout.json), [restart transport probe](thuy-merged-browser-restart-transport.json). Final harness prefers buttons, waits for loaded data, uses a separate profile, closes the PDF popup, focuses before screenshot and waits for restarted API readiness.
- Diff review caught unintended Windows text decoding in two client edits; original UTF-8 strings were restored before the final build/browser pass. No product requirement changed.

## Preservation review

Original foundation, campaign, application and teammate test files/assertions remain unchanged after their genuine checkpoints. Added integration/value files are additional assertions. Review git diff -- server/test and comparison against origin/main for inherited tests; only Thuy's previously committed/new test files differ from the teammate branch. docs/api and mock have no integration edits, released migration 001 and schema fixtures remain intact, and the supplied checker is unchanged. Incoming Tien contract 03 changes were preserved by the merge, not authored here. The only new migration remains reviewed 002 for campaign order. Old evidence and archives are retained with historical limits; the original foundation audit file was restored after the scanner wrote its fixed output path, with this new audit saved separately.

## Remaining limits and next action

All 27 route implementations and the integrated local C1-C11 path are present. No domain owner or backend endpoint remains missing in this checked scope. Linux node:22-slim, hard CPU/RAM/process caps and server-wide network isolation were not reproduced; Docker was not found in the available shell. A non-reset database upgrade CLI is not supplied; use explicit seed only for the disposable demo. Notification wording lacks product-owner confirmation and root log placement intentionally differs from the rubric. Self-assessment remains unscored. No packaging/submission/P16/PA5 or remote push was performed. Next publication action, if requested, is pushing this integrated branch after the local documentation checkpoint.

## December 7 assessment follow-up

The earlier integration counts are scoped results, not a complete rubric-conformance claim. Subsequent [assessment probes](thuy-self-assessment-probes.json) confirm NUL-bearing campaign/login strings produce 500 and a genuine PDF named ../../index.js is refused despite the S5 acceptance requirement. The same PDF with an ordinary filename succeeds. Source/contracts/tests were not changed during scoring. [Current self-assessment](../../SELF_ASSESSMENT_REPORT.md) claims 84/100 with deductions; it supersedes this report's earlier unscored-template status. Previously recorded 78/78, 118 default contract examples and 30 browser checks remain historical results for their actual inputs.

Reassessment update: the additional browser run passes 40/40 including Unassigned/conflict/refused-confirmation paths. The pending corrected tests remain 13 PASS/5 FAIL with production source unchanged. SELF_ASSESSMENT_REPORT.md now claims 81/100 for the current working tree; the prior 84 was before the corrected RED checkpoint was counted. Historical 78/78/default-checker/browser evidence remains scoped to its actual source/assertions.

Remediation completion: after explicit checkpoint/implementation approval, 77d9988 fixes the confirmed NUL and byte-valid PDF metadata-policy defects. [Final acceptance](THUY-REMEDIATION-ACCEPTANCE.md) records 84/84 clean tests, 118 live examples and 41 browser checks. The current assessment is 93/100; the earlier 84/81 figures above remain historical. No source/history evidence was invented to remove the remaining deductions.
