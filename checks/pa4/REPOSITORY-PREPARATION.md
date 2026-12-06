# PA4 repository preparation — December 6, 2026

Baseline: `5b47257` plus uncommitted cleanup. Current task: include the supplied PA4 assignment material and archive PA3-only records; no Express implementation, commit, push or PA5 work.

## Changes and preservation

- Moved PA3 plans, allocation, handoffs, rubric and checks to `archive/pa3/`. Preserved pre-cleanup root snapshots and the older final brief. The mixed old brief/log snapshots contain the original prior PA4 entries too; those PA4 entries remain active at root.
- Added the supplied PA4 rubric and current final brief, unchanged. Supplied checker and README match the prior root versions and remain byte-identical to the attachments.
- Kept client source/build, mock source/fixtures, current API resource definitions/examples, PostgreSQL schema/seed design, existing PA4 evidence and the live historical integration record. API index change is only the moved evidence link and its dated Changes entry.
- Replaced root assessment content with ten unscored PA4 rows while retaining its columns, team lines and reflection sections. Preserved the AI-log entry format and existing PA4 entries. Kept original user prompts with English scope notes.
- Replaced the obsolete frontend-focused repository rules with PA4 preparation/backend/test-first constraints and explicit unimplemented status. Added assignment/requirements guides and repaired active documentation links.
- At the user's explicit request, old log content lives in the archive instead of above PA4 in the root log. This differs from the rubric and is disclosed, not counted as compliance. No PA3 results are claimed as PA4 passes.

## Checks actually run

| Check | Result |
|---|---|
| Initial git status | Clean at task entry; existing PA4 contract, design and evidence already committed |
| Archive manifest SHA-256 validation | 45/45 preserved files match their pre-cleanup hashes |
| Supplied resource comparison | All four files match source SHA-256 hashes; final brief differs from its older archived version |
| Active Markdown file-target scan | No missing file targets in root/current docs; historical links inside archived records are intentionally left unchanged |
| `git diff --exit-code -- client mock BACKEND.md contract-check.mjs contract-check-README.md archive/pa2 docs/api/01-auth.md docs/api/02-campaigns.md docs/api/03-interview-setup.md docs/api/04-applications.md docs/api/05-schedule.md docs/api/06-interviews.md docs/api/07-results.md docs/api/08-notifications.md docs/planning/CONTRACT-INTEGRATION.md` | Exit 0; reused source, existing schema design, original checker, API resources and older archive unchanged |
| `git diff --check` | Exit 0 |
| `node checks/pa4/static-contract-check.mjs --repo . --json checks/pa4/repository-preparation-static.json` | PASS: nine files, 118 paired executable examples, 27 indexed endpoints; no missing coverage, unknown token names or malformed JSON answers |
| `node --check contract-check.mjs` | Exit 0 |
| Root self-assessment shape | Ten criterion rows; total maximum 100; claimed score is unassessed template zero |

The first archive integrity check caught a naming collision between the original root README snapshot and the new archive guide. Renamed the original snapshot to README-PA3.md, recovered its exact bytes from the clean starting revision including its CRLF line endings, verified against the hash captured before moving, and reran the manifest check successfully. No preservation claim was made from the failed intermediate check.

Machine-readable details: [preservation and link checks](repository-preparation-checks.json), [static contract check](repository-preparation-static.json), [original hashes and paths](../../archive/pa3/preservation-manifest.json).

## Not run / unresolved

No Express server or database exists yet. No npm test, seed, JWT/security attack run, live contract checker, C1–C11 browser walk, rebuild or clean-copy marking rehearsal was run for this documentation/archive task. Existing BACKEND.md is a draft and still needs the required runnable sections. No stack libraries, upload-store choice, teammate approvals or product-owner answers were invented. No detailed PA4 planning prompt or PA5 file has been written in this cleanup step; PA5 requirements have not been supplied.

The user did not authorize a pre-task commit; none was created. This cleanup remains reviewable as an uncommitted change and no retroactive history has been fabricated. Future test-first contract/test checkpoints need explicit commit authorization.
