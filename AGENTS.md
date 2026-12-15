# ClubFlow - active rules

Read plan.md, HARNESS.md, BACKEND.md, FRONTEND.md, docs/api-architecture.md and docs/api before changing product behavior. The supplied rubrics/brief in docs/assignment define requirements. Detailed PA4 constraints remain binding in [PA4 rules](docs/planning/PA4-AGENT-RULES.md); historical task-start instructions do not restart completed work. Inspect git status and relevant diffs; preserve teammate changes.

## Current scope and ownership

December 7, 2026: improve the PA5 dossier toward an evidence-backed 91-point claim. Thuy's package was published in 7da6f28; current local source includes Tien's audit and My's independent/manual reviews, merged at 01324b6. Their evidence is recorded in HARNESS; final tagging, exact-tag replay, package inspection and submission remain pending. Do not report them as completed.

This request authorizes local fixes and verification. The earlier approval covered publication of the original Thuy package only; no new commit/amend/push/PR, final tag, ZIP or submission is authorized. No agent delegation or Vietnamese writing skill is requested.

Keep real ownership: Thuy shared backend/auth/schema, campaign/submission/own views and PA5 integration; My shared frontend/auth/router, scheduling and independent review; Tien setup/screening/private CV/interview/results and evidence audit. Do not impersonate members or invent approval.

## Stack and commands

Keep React/BrowserRouter/Vite/plain CSS, Express/PostgreSQL17 and node:test/assert/fetch. Node >=22.12; verified source replay uses 22.23.5. From root:

```sh
npm ci --ignore-scripts
npm --prefix client ci --ignore-scripts
npm --prefix server ci --ignore-scripts
npm run format:check
npm run lint
npm test
npm run build
```

Use the same three gates locally and in push/PR CI. Root development tools are recorded in checks/pa5/gate-decisions.md. Configure the five server/.env.example variables locally; HARNESS documents defaults and disposable database setup. Runtime environment reads belong in server/src/config/env.mjs. Startup never seeds; seed/reset only your verified disposable database, never teammate or production data.

## Never rules

- Never commit secrets, private env files, uploads or the excluded foundation prompt; never send real student CV/data to an assistant or seed. Keep examples free of credentials.
- Never weaken/remove/skip assertions, focus tests, suppress lint or mask CI failures to obtain green. Genuine contract corrections need explicit authorization and a recorded checkpoint before implementation. Review git diff -- server/test docs/api mock after each task.
- Never trust client role/ownership, interpolate input into SQL, reflect arbitrary CORS origins or use a fallback JWT key. Validate inputs; verify JWT signature/algorithm/expiry; enforce R1-R8/S1-S5, private-note boundaries and confirmation/publication locks.
- Accept PDFs by actual bytes and the 5 MB limit, regardless of filename/MIME (I3: 7539e47 -> 77d9988). Generate private keys and clean rejected writes.
- Resolve both seeded and generated private CV keys only after authorization (I1: 5d3caf0 -> 9921838); never derive paths from original filenames.
- Never invent incidents, history, authors, human actions or passes. Label local failure demonstrations and source/tag precisely; append dated corrections under PA#5 without rewriting old AI-log entries.
- Preserve archives/hashes, client/dist, .git, active contracts/tests/run guides and checks/pa4. Keep API Markdown Changes last with actual dates; preserve product RED/checkpoint/GREEN requirements.

Human decisions stay with the actual operator: My's recorded manual review is evidence, not permission for a new release. A clean source replay is not an exact-final-tag replay. See HARNESS for current evidence and unresolved release steps.


Packaging update, December 7, 2026: the user requested a local ZIP and extracted-copy verification. This authorizes that package only, including project Git history while excluding private internal Codex recovery snapshots. No new commit/push/final tag or submission is authorized; original Git history remains untouched.

## PA6 source organization - December 15, 2026

The user authorized local cleanup using the supplied FitLife/Tutor repositories as structural references while preserving PA architecture and API requirements. Keep client/ and server/, existing dependencies, and the original per-resource docs/api contracts. docs/api-architecture.md is the generated single reading entry; run npm run docs:api after contract documentation changes and npm run docs:api:check to detect drift.

Backend paths are routes/, controllers/, repositories/, services/ and validators/ under server/src; frontend uses pages/, components/, context/, api/, styles/ and utils/. Update imports and current documentation when moving a module; do not rewrite archived evidence or old AI-log entries to replace historical paths. Tests, mock, supplied checker, archives and PA4 evidence must remain unchanged during organization-only work.

The supplied PA6 rubric supersedes the former December 8 date and PA5-only build restriction: PA6 is December 29 online; materials are due December 27 at 22:00 Asia/Saigon. No new commit/push/tag/submission or contribution-share claim is authorized by this cleanup.

## Branch publication authorization - December 15, 2026

The user explicitly authorized committing and pushing the accumulated frontend/project-structure work to feat-overall-frontend-and-project-structure, with a matching commit message. This supersedes earlier no-commit/no-push limits only for this branch publication. Preserve private env/uploads/internal snapshots and original contracts/tests/archive evidence. No main merge, PR, final tag, package, submission or contribution-share claim is authorized by this request.
