# P08 submission and own reads ? test checkpoint

December 7, 2026. P06 is locally green after the genuine e40ab40 test checkpoint; its source remains uncommitted. User approved busboy in the current exchange. This P08 checkpoint has not been committed and does not authorize implementation until the required explicit test-commit approval arrives.

## Scope and candidate files

Commit only:

- server/test/applications.test.mjs
- server/test/fixtures/application-contract.json

The frozen oracle copies APP-MINE, APP-DETAIL, APP-DUPLICATE, APP-CV-TOO-LARGE and APP-NEW from the current 04 contract, including a source hash normalized to UTF-8/LF. Runtime expectations are not regenerated from changing contracts or implementation.

Thirteen HTTP cases cover own list/detail and private fields; accepted A04 with DB/file-byte checks and unchanged seed records; duplicate 409/A01 with no counter/file changes; missing/invalid/unknown form fields and 300/301-word limits; PDF signature/name/MIME and limit/limit+one rejection/acceptance; malformed and duplicate multipart parts; concurrent creation with one record/file; Applicant-role enforcement; queries/SQL-injection IDs/unknown references; closed and confirmed precedence; transaction rollback on an isolated trigger refusal; and partial upload disconnect cleanup. Every negative scenario starts with an allowed own-read control; accepted writes are additional controls where applicable.

Initial closed/confirmed fixtures and a temporary per-test database trigger are bounded harness data, not production routes or canonical seed changes. The confirmation fixture is the same internally consistent initial state used by campaign guards; it does not prove My's confirmation API. The existing test helper and all committed assertions are untouched.

## Actual commands and results

Node22 syntax check passed. From server/:

node --env-file-if-exists=.env --env-file-if-exists=.env.test --test test/applications.test.mjs

Final candidate: 13 FAIL, 0 PASS, exit 1; [output](thuy-p08-before-implementation.txt). The existing own-list route is missing, so failures stop at its allowed control. These are feature-absence failures, not meaningful R2/R3/S4/S5 security RED proof. No temporary unsafe route was added to manufacture RED. The earlier eleven-case run is [preserved](thuy-p08-before-implementation-initial.txt); new cases and a copied fixture-variable correction were completed before this checkpoint, without weakening prior assertions.

The implemented foundation/P06 slice remains 39/39 PASS and the strict fresh-seed 02 checker is 9/9 PASS, as recorded in [P06 verification](THUY-P06-CAMPAIGNS-GREEN.md). Adding this pending unit makes the whole discovered suite non-GREEN. No 04 checker was run, because that file also includes Ti?n's unimplemented review/CV endpoints; no full resource or milestone PASS is claimed.

## Parser and storage coordination

The user explicitly approved busboy. Candidate pin: busboy 1.6.0, whose npm metadata lists Node >=10.16, streamsearch ^1.1.0 and only test/lint scripts; streamsearch 1.1.0 metadata lists Node >=10 with test/lint scripts. Metadata was inspected with npm view, without installing. [Upstream package documentation](https://www.npmjs.com/package/busboy?activeTab=code) documents streaming size/truncation limits and filename handling. Actual npm ci --ignore-scripts/offline validation of this new dependency remains pending installation after the test gate.

Storage remains local UPLOAD_DIR outside src. Proposed shared interface for Ti?n is in [CV coordination draft](../../docs/handoffs/pa4/THUY-CV-WRITE-INTERFACE.md). This is a reviewable proposal, not claimed teammate approval or a protected-CV implementation. No dependency, DB/file state, contract, frontend or other member's endpoint was changed for P08 preparation.

## Review and next action

Review git diff -- server/test plus the two new untracked candidates. Committed campaign/oracle and original foundation tests/helper remain unchanged; docs/api, mock/client and package/lockfile diffs are empty. No P08 source/import change exists and the index is empty after the prior authorized test commit.

Obtain explicit authorization to commit only the two candidate files above. Then install the approved exact parser pin without lifecycle scripts, preserve original assertions, implement this unit against stable seeded setup, verify actual DB/file cleanup and survival of clean offline installation, and report precise coverage. Later own interview/result/notification projection tests and API-generated confirmation/publication prerequisites remain separate P11/P12 work; P13?P15 depend on other owners. No implementation commit/push or P16/PA5 packaging is authorized.
