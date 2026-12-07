# ClubFlow - active repository rules

Read [plan.md](plan.md), [HARNESS.md](HARNESS.md), [BACKEND.md](BACKEND.md), [FRONTEND.md](FRONTEND.md), the supplied [rubrics](docs/assignment/) and current [API contracts](docs/api/). Before editing, inspect `git status --short` and relevant diffs; preserve teammate work. Detailed PA4 security/test/ownership instructions remain binding in [PA4 rules](docs/planning/PA4-AGENT-RULES.md); historical task-start descriptions do not restart completed work. This concise entry point replaces no product constraint.

## Scope and ownership

December 7, 2026: the user requested execution of Thuy's plan.md work package and recording all her instructions in AI-LOG.md and brief.md. This authorizes her gate/tooling/CI implementation, candidate checks and dossier preparation. Root development-only dependency decisions are recorded in checks/pa5/gate-decisions.md. Existing planning-branch publication approval does not authorize publishing these new implementation changes. No new commit, amend, push, PR, final tag, ZIP or submission is authorized. No agent delegation or Vietnamese writing skill is requested.

Thuy owns shared backend/auth/schema, campaigns/submissions/own views and PA5 integration; My retains shared client/auth/router and scheduling, then final PA5 review; Tien retains setup/review/private CV/interviews/results and the independent evidence audit. Gate formatting does not transfer product authorship. Do not impersonate members or claim their approval, audit or review.

## Stack and commands

Keep React, BrowserRouter, Vite, plain CSS, Express, PostgreSQL 17 and node:test/assert/fetch. Use Node 22.12+ (candidate verification: 22.23.5). From root:

```sh
npm ci --ignore-scripts
npm --prefix client ci --ignore-scripts
npm --prefix server ci --ignore-scripts
npm run format:check
npm run lint
npm test
npm run build
```

Set the five server/.env.example variables locally; never print credentials. Follow HARNESS for a disposable database, random JWT_SECRET, private UPLOAD_DIR and schema-isolated tests. Runtime reads environment only in server/src/config/env.mjs. Starting the server never resets data. Seed is destructive and requires your own disposable database; never reset a teammate's database. CI uses the same three gates on every push with a disposable PostgreSQL17 service.

## Product and evidence never list

- Never commit environment files, real-service secrets, uploads or the excluded personal foundation prompt; never put a real student's CV/personal data in a prompt or seed. Keep examples placeholders only.
- Never weaken/remove/skip assertions, use only/todo, add lint suppressions or mask CI failure to get green. Required contract corrections need explicit authorization before implementation. Preserve exact checkpoint tests. Review `git diff -- server/test docs/api mock` after every task.
- Never trust client role/ownership, interpolate request data into SQL, reflect arbitrary CORS origins or use a fallback JWT secret. Validate body/path/query, verify JWT algorithm/signature/expiry and authorize private CVs and every list. Keep R1-R8/S1-S5 and confirmation/publication locks.
- CV acceptance is based on actual PDF bytes and the 5 MB limit, not extension/MIME (PA4 incident I3 in HARNESS; 7539e47 -> 77d9988). Use generated private keys and clean rejected writes. Notes never reach applicants/interviewers.
- Private CV resolution must support both seeded and generated safe keys after authorization (incident I1; 5d3caf0 -> 9921838). Do not derive storage paths from original filenames.
- Never fabricate incidents, checkpoint commits, historical Actions runs, human actors, passes or submitted-build provenance. Label isolated failure demonstrations and dirty candidates explicitly. Preserve archive hashes and old whole-project log entries; append truthful Tool/Request/Changed/Rejected/Checks under PA#5.
- Keep client/dist, active contracts, source/tests/run guides, .git and checks/pa4 intact. API Markdown edits require dated Changes last. Product changes retain real HTTP RED/checkpoint/GREEN requirements from the detailed PA4 rules.

Final review belongs to My after the Thuy/Tien handoff. A local candidate is not checks/gates-final.txt: that artifact requires an authorized final commit and fresh exact-source replay. Tien's audit, My's review and actual Actions capture remain explicit gaps until performed.


Publication authorization update - December 7, 2026: the user explicitly requested committing Thuy's PA5 package with message `feat: add thuy part for pa5` and pushing it to the new `pa5-thuy` branch on origin. This supersedes the earlier no-new-commit/push boundary for this package only. Prior uncommitted-candidate descriptions and source manifests record the pre-publication verification state; they are not final-tag replay evidence. This authorizes no main push, PR, final tag, packaging or submission, and does not supply Tien's audit, My's final review or an Actions result.
