# Self-assessment — PA#4

Submitted by: 24127086 — Trần Hoàng Khánh My  
Submitted by: 24127248 — Nguyễn Trần Phương Thuý  
Submitted by: 24127308 — Nguyễn Hoàng Tiến

**Total we claim: 94 / 100**

Reassessed December 7, 2026 against the supplied [official PA4 rubric](docs/assignment/PA4-rubric-express-back-end.pdf), after the user explicitly approved the contract/test checkpoints and verified repair commits. This is an evidence-based team claim for corrected implementation 77d9988 and the rebuilt client, not a lecturer grade. Earlier 84/81 assessments describe earlier source/test states. The 84-case clean run, corrected behavior probes and 41-check browser run apply to the actual fixed source; no pending RED is represented as GREEN.

| Criterion | Max | We claim | Evidence |
|---|---:|---:|---|
| 1. The contract, served | 15 | 15 | [Final per-file results](checks/pa4/thuy-fixed-contract-summary.json): all 27 endpoints and 118/118 examples, fresh seed/listener per file. [Regression tests](server/test/nul-validation.test.mjs) now return field-specific 400 for NUL JSON input; [resource-ID test](server/test/nul-resource-ids.test.mjs) verifies safe 404 after authenticated controls, preserving 401 for invalid/missing tokens. Contract 04 correction and tests precede code in 7539e47. |
| 2. The rules R1–R8 | 15 | 14 | The [final clean suite](checks/pa4/thuy-remediation-clean-tests.txt) and [independent probes](checks/pa4/thuy-self-assessment-probes-fixed.json) support all eight rules. Deduct 1: some [BACKEND rule checks](BACKEND.md#5-rules-tests-and-direct-requests) summarize the request sequence and link to tests or contracts rather than listing complete, independently runnable HTTP or curl requests with their API prerequisites. |
| 3. The whole flow on the real API | 10 | 10 | [Built-client run](checks/pa4/thuy-fixed-browser.json): 41/41 checks, zero runtime exceptions. Actual C1-C11, disguised HTML rejected by bytes before POST, real PDF named index.js accepted/opened, genuine Unassigned/conflict/refused-confirmation displays, recovery, independent results, restart persistence and rejected-session handling. [Harness](checks/pa4/run-fixed-browser.mjs) uses real Express/DB/API prerequisites and blocks external browser requests. |
| 4. Structure, database and seed | 5 | 5 | Modular routes/middleware/repositories, one environment-reading module, committed schema/migrations, DATABASE_URL-only PostgreSQL17 and reproducible seed. [Clean offline installation](checks/pa4/thuy-remediation-clean-install.txt) succeeds without scripts. Original empty/repeated-seed/hash/file/restart assertions pass in the final suite; DB schema/seed and original normal-file fixtures are unchanged. |
| 5. Sign-in, JWT and roles | 10 | 10 | Original [auth](server/test/auth.test.mjs)/[security](server/test/security.test.mjs)/resource tests pass: five accounts, salted scrypt hashes, identical credential refusal, HS256 signature/algorithm/expiry/claim verification, role/owner/assigned access and private-note protection. New invalid-ID guard authenticates first. BACKEND documents sessionStorage/sign-out; [browser restart](checks/pa4/thuy-fixed-browser.json) clears a rejected session and returns to sign-in. |
| 6. The five security flaws S1–S5 | 15 | 15 | S1 3/3: bound SQL plus injection/operator/NUL JSON/resource-ID controls. S2 3/3: [reviewed history audit](checks/pa4/thuy-fixed-secret-audit.json) and [actual missing-secret startup](checks/pa4/thuy-fixed-missing-secret.txt). S3 3/3: successful attacker-Origin HTTP control without wildcard/reflection. S4 3/3: owner/assigned/publication-filtered reads and note exclusion. S5 3/3: actual signature/size limits, genuine traversal-name acceptance, generated keys, private application/pdf serving, rejection/DB-refusal/disconnect cleanup; [tests](server/test/applications.test.mjs) and [independent probes](checks/pa4/thuy-self-assessment-probes-fixed.json). |
| 7. Tests | 10 | 10 | [Final source-matched clean Node22 run](checks/pa4/thuy-remediation-clean-tests.txt): 84/84, no skip/only/todo, 109.1 seconds; npm ci --offline --ignore-scripts succeeds. Real HTTP tests include all R1-R8/S1-S5 IDs and successful controls. [Semantic NUL/PDF RED](checks/pa4/thuy-remediation-red.txt) and [resource-ID RED](checks/pa4/thuy-nul-ids-red.txt) precede 77d9988 through 7539e47/bb9e09b. Only the explicitly corrected, documented filename/MIME refusal expectation changed; signature/size/cleanup assertions and frozen normal-file oracle remain intact. Earlier feature-absence RED limits remain disclosed. |
| 8. The brief and the rules file | 5 | 3 | [Brief](brief.md) and [rules](AGENTS.md) specify contracts, R/S constraints, stack, env/dependency limits, test-first/commit gates and checks. Deduct 2: separate original-request records were removed at the user's direction, so exact prompt wording cannot be demonstrated from the retained record. Current heading/style changes do not restore that evidence. |
| 9. AI-LOG.md | 10 | 8 | [AI log](AI-LOG.md) restores the original PA2/PA3 entries above PA4 and indexes the R6 conflict-response and S5 PDF corrections, including the detection tests, fix commits and assertion comparisons. Deduct 2: the foundation completion entry is retrospective and original request wording and contemporaneous task records are incomplete. |
| 10. Commit history | 5 | 4 | The [checkpoint index](#checkpoint-to-implementation-index) shows substantive, separately committed tests and implementations across all three contributors. Deduct 1: not every assistant request has a pre-task snapshot and `f0672ff` groups foundation resources. |
| **Total** | **100** | **94** | Evidence-backed team claim; six points remain unclaimed. |

## Checkpoint-to-implementation index

| Contributor / work | Earlier checkpoint(s) | Implementation |
|---|---|---|
| Thuý — shared foundation and JWT | `ee2709e`, `597d2cd`, `be3f170`, `fffaf7a` | `f0672ff` |
| Thuý — campaign publication; submission and integration | `e40ab40` (campaigns); `6c15a20`, `5d3caf0`, `e248eb5` (submission and integration) | `5eeac4d`; `9921838` |
| My — R5 generation, R6 conflicts, R7 confirmation | `16d5969`, `f34ce4a`, `05e6ea4` | `2a35454` |
| Tiến — P07 setup, P09 screening/CV, P12 interviews/results | `685bcdc`, `af5f9f5`, `9dc8147` | `b351b78`, `2f16c2e`, `1e72bfb`, respectively |
| Thuý — PDF contract correction and malformed input regressions | `7539e47`, `bb9e09b` | `77d9988` |

## What we did not manage

The exact original wording of all requests and a complete contemporaneous foundation transcript are unavailable. Some `BACKEND.md` rule checks still use shorthand rather than complete request sequences. Not every past request has a pre-task commit, and foundation code landed as a grouped implementation. Restoring the earlier log entries and indexing the existing commits do not fill those gaps.

Linux node:22-slim under enforced one CPU/1 GB/256-process limits and server-wide external-network isolation have not been reproduced. WSL Ubuntu exists, but it has no Linux Node/Docker/psql on the inspected path and its localhost/default-gateway probes cannot reach the configured Windows PostgreSQL service. No firewall or DB access policy was weakened to create a rehearsal. Actual verification is Node22.23.5 Windows with PostgreSQL17.12, offline package installation and local API/DB tests; browser interception is narrower than OS isolation. Full feature points are a local evidence-backed claim, subject to the lecturer's constrained run.

The strict 04 checker reports a PDF-body-only mismatch because the example documents no text body; default 04 passes 26/26, and real PDF byte tests pass. Other non-auth/non-binary resources pass strict values. Notification wording still lacks product-owner confirmation. A separate non-reset database upgrade CLI is not supplied; explicit seed is only for disposable demo state. Packaging/P16, submission, PA5 and a new remote push are outside this repair request.

Earlier failed parallel/launch/browser runs and pre-fix assessment artifacts remain available. The original S5 filename/MIME refusal policy conflicted with the official byte-based acceptance requirement; the user authorized that correction, contract Changes and checkpoint 7539e47 document it, and stronger valid-file assertions now accompany all prior byte/size/cleanup assertions. Neither the supplied checker nor seed was altered to obtain a pass.

## What we would do differently

Keep the official adversarial examples as independent acceptance checks before writing implementation, including byte-valid PDFs with hostile names/MIME and malformed input that PostgreSQL text cannot represent. Preserve meaningful RED, the explicitly approved requirement correction and original assertions. Use the new JSON/ID and upload regressions in every future replay.

Capture request details and concrete corrections as work occurs, with a pre-task snapshot/commit for every authorized change. Preserve distinct requirements, actual outcomes and environmental limitations, and prepare the constrained Linux rehearsal before the next submission rather than claiming it from Windows results. Keep the explicit UI-refusal and restart checks with the source/build they tested.

## Assessment evidence and arithmetic

[Remediation acceptance](checks/pa4/THUY-REMEDIATION-ACCEPTANCE.md) links exact commands, commits, RED/GREEN, clean-source comparison, checker modes and browser evidence. Points: 15 + 14 + 10 + 5 + 10 + 15 + 10 + 3 + 8 + 4 = 94. Security subtotal: 3 + 3 + 3 + 3 + 3 = 15. Relative to the previous 93-point report, AI log and commit history each gain one point, and the rules criterion loses one for incomplete standalone request documentation. Runtime verification is unchanged.

This is before any lecturer honesty/late adjustment. No final awarded score or submission time is inferred. Later code changes must replay the relevant checks before carrying forward these claims.
