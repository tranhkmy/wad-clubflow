# ClubFlow ? PA5 harness preparation

ClubFlow uses Vite/React, Express and PostgreSQL17. The user requested PA5 planning and archival preparation; the final dossier, missing gates, final-tag rehearsal and submission remain pending. See [the three-member plan](plan.md) for ownership, dependencies, evidence requirements and release boundaries.

## Start here

- [Repository rules](AGENTS.md), [official PA5 rubric](docs/assignment/PA5-rubric-harness-and-ai-dossier.pdf) and [ClubFlow product brief](docs/assignment/ClubFlow-final-project-brief.pdf).
- [BACKEND.md](BACKEND.md) for database, environment, seed, API, tests and known limits; [FRONTEND.md](FRONTEND.md) for roles, routes and client behavior.
- [Current API contracts](docs/api/README.md), [whole-project AI log](AI-LOG.md) and [task record](brief.md).
- [PA4 preservation manifest](archive/pa4/README.md), including both assessment variants preserved after pulling main.

## Run the current build

Use Node22+ (client requires >=22.12 on Node22) and PostgreSQL17. In server/, run npm ci --ignore-scripts; create local .env from .env.example and configure the variables documented in BACKEND. Use a disposable demo database before npm run seed, then npm start. Ordinary startup does not reset data. Use a separate disposable test database for npm test.

In client/, run npm ci --ignore-scripts and npm run dev, or npm run build followed by npm run preview. Both dev and preview proxy relative /api to localhost:3001. Use the real Express backend for the final build. The retained mock/ is a historical frontend reference and is not the PA4/PA5 backend.

## Repository map

| Path | Purpose |
|---|---|
| plan.md | PA5 member allocation, rubric targets, ordered exit checks and pending deliverables |
| AGENTS.md | Active assistant instructions and retained PA4 constraints |
| client/, client/dist/, server/ | Runnable product, retained build, backend schema/seed/tests and lockfiles |
| docs/api/, BACKEND.md, FRONTEND.md | Active contract and setup guides; do not archive their only current copies |
| AI-LOG.md, brief.md | Whole-project log and task provenance |
| SELF_ASSESSMENT_REPORT.md | Currently main's PA4 assessment; replace with evidence-backed PA5 six-criterion report in the dossier phase |
| docs/assignment/ | Official PA5/PA4 rubric and shared ClubFlow brief |
| checks/pa4/ | Existing PA4 evidence, including authentic failures and limitations |
| checks/ | PA5 gates-final.txt and ci-runs.png must be created from actual final replay and Actions history |
| archive/pa4/ | Byte-preserved transition snapshots and pull-conflict versions; not submitted-build evidence |
| archive/pa2/, archive/pa3/ | Historical milestone sources and checks, retained unchanged |
| contract-check.mjs, contract-check-README.md | Original supplied checker and instructions, retained unchanged |

HARNESS.md, formatter/linter/CI work and final evidence remain tasks in the plan. File presence and earlier PA4 pass counts do not establish PA5 acceptance.

PA5 is due December7, 2026 at 22:00 Asia/Saigon. The final submitted commit is also the PA6 build on December8. Submission must retain hidden .git and client/dist and exclude dependencies, local environment files, uploads, temporary files and the excluded personal prompt. No final tag, package or submission has been produced by this preparation.
