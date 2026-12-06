# Assessment remediation - review and RED checkpoint

December 7, 2026. The user requested correction of deducted behavior. An attempted baseline commit was rejected by automatic approval review because it found no explicit authorization for this new commit. The entire command was rejected before executing; no files were staged or committed by it. No indirect or alternative commit was attempted. Production source remains unchanged pending the required checkpoint approval.

## Concrete checkpoint to review

- docs/api/04-applications.md: revise the CV input rule to the official S5 table, using actual PDF bytes/size rather than filename extension/declared MIME; append the dated Changes entry last. Normal executable examples and fresh-seed ordering remain unchanged.
- server/test/applications.test.mjs: retain all HTML/empty/oversize/boundary/cleanup/concurrency/rollback/disconnect assertions. Move exactly the three incorrect filename/MIME refusal cases to stronger acceptance cases that verify generated private keys, byte-identical files, authorized PDF responses and unchanged prior records.
- server/test/nul-validation.test.mjs: real valid login/campaign controls followed by field-specific malformed-NUL login/campaign/nested-field validation assertions; verify campaign state remains unchanged.
- AI-LOG.md: current correction record and truthful approval/test boundaries, retaining prior pending documentation changes.
- checks/pa4/thuy-remediation-red.txt and this report: authentic failure evidence and next gate.

The official PDF S5 table explicitly requires a real PDF named ../../index.js to be accepted under a generated server-owned key. The prior contract and test extension/MIME gates conflict with that requirement; the user's request to fix the identified deductions covers this substantive correction. This is documented as a real rule correction, not an unexplained assertion relaxation. The existing frozen normal-file JSON oracle remains unchanged.

## Actual results

Node22 command from server/:

node --env-file-if-exists=.env --env-file-if-exists=.env.test --test --test-concurrency=1 test/nul-validation.test.mjs test/applications.test.mjs

Result: 13 PASS, 5 FAIL, exit 1, about 21 seconds. The two NUL cases currently return 500, and all three valid-byte/metadata acceptance cases currently return 400. Allowed controls succeed; these are semantic REDs on existing routes. Production source, seed, packages and client source are unchanged. Existing baseline 78/78 results remain historical for their original assertions, not a GREEN claim for this corrected requirement.

Additional verification-only browser script run-remediation-browser.mjs uses current built dist, real API/DB, API-created unassignable availability and genuine A01/A02 overlap. It verifies Unassigned reason, both conflict IDs/time, refused confirmations, recovery and the original C1-C11/restart/session path. Output: 40/40 PASS; no runtime exceptions. [Browser evidence](thuy-remediation-browser.json), screenshots/remediation-*. This closes the previous UI-refusal evidence gap without changing production behavior. It does not establish the unimplemented NUL/PDF corrections.

WSL Ubuntu-22.04 is installed with systemd/cgroup controllers, but discovery found no Linux node, Docker or PostgreSQL client; the npm executable points at Windows. This does not establish a Node22-slim/one-CPU/1-GB/256-process rehearsal. No environment pass is claimed.

## Provenance and next action

Requests remain faithful English restatements with one concise provenance declaration; no written text is misrepresented as an original transcript and no contemporaneous history is invented. Prior raw-request deletions remain honored. Historical tests/results and scores are not rewritten to hide deductions.

Obtain explicit permission to create the contract/test checkpoint and subsequent verified remediation implementation commits. The automatic rejection specifically concerned committing without fresh explicit authorization. After approval: commit the reviewed checkpoint, implement NUL validation and byte-based upload acceptance, align the client byte check, replay original assertions except the documented rule correction, run current-behavior probes and per-file checker/clean/browser verification, then revise marks only from verified outcomes. Existing missing pre-task history and original-wording provenance cannot be repaired by fabrication.

## Completed after explicit approval

The user subsequently approved the checkpoint and verified repair commits. This checkpoint was committed as 7539e47; bb9e09b adds the malformed-ID RED; verified implementation is 77d9988. Targeted tests now pass 18/18, final clean suite 84/84, contract examples 118/118 and browser 41/41. The earlier blocked/pending statements above describe their actual earlier point in the sequence. [Final acceptance](THUY-REMEDIATION-ACCEPTANCE.md) supplies evidence and remaining limits.
