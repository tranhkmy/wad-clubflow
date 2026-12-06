# PA4 requirements reading guide

Source: [PA4 rubric](PA4-rubric-express-back-end.pdf), read December 6, 2026, and the [final project brief](ClubFlow-final-project-brief.pdf). This guide is not a replacement for them. Authorization comes from the current user request; reading this guide does not execute its tasks. Current foundation implementation status and limits are in [BACKEND.md](../../BACKEND.md).

## Deliverable and environment

- Same team of up to three; 7% of the course, 100 points. Due Monday, December 7, 2026 at 22:00 (course local time, Asia/Saigon).
- Express in `server/`, with its own `package.json` and committed lockfile; `/api`, `PORT`, listen on all interfaces. Split routes, middleware and data access; one environment-reading module.
- Implement every endpoint and example in `docs/api/`. Revise a genuinely wrong contract first, append a dated `## Changes` entry and obtain an explicitly authorized contract commit before implementation. Never change contracts, tests or seed merely to make code pass.
- PostgreSQL by default (marking uses PostgreSQL 17); MongoDB 8 allowed. Database reached only through `DATABASE_URL`, offline and outside the repository. Existing `BACKEND.md` is a PostgreSQL 17 design draft, not an implemented database.
- `npm run seed` creates schema and reproducible state on empty and previously seeded databases. Ordinary restart preserves data. Use an example clock variable such as `APP_TODAY` for the past demo timeline, separate from JWT expiry time.
- Five accounts: `exec`, `studentA`, `studentB`, `int-content`, `int-comms`. A01/A02 belong to studentA, studentB starts with an application, A01 has a documented internal screening note; no person has both Applicant and Interviewer roles. Current seed specification and next IDs are in `BACKEND.md` and the contract.
- JWT signed with required `JWT_SECRET`, expiry at most 24 hours; hashed passwords. Same wrong-password/unknown-account response. Verify signature, algorithm and expiry; role from verified token, never caller-supplied role.
- Validate body, path and query inputs; malformed JSON returns 400, missing record 404, unknown fields rejected or ignored without storage. One contract-shaped error handler, field-specific errors, no stack traces.
- CV: PDF at most 5 MB, signature starts `%PDF-`, server-generated filename/key. Store in `UPLOAD_DIR` outside `server/src/` or a private S3-compatible bucket. Rejected files leave no stored residue. Serve protected files as `application/pdf`.
- React continues using relative `/api`; rebuild `client/dist/`. Preserve server refusal reasons, own-data restrictions and 401 redirect to sign-in with a message. Complete C1–C11 on real persistent backend.

## Rules to prove through real HTTP tests

| ID | Required behavior |
|---|---|
| R1 | Invalid publication returns 400 with field errors and leaves the campaign a draft. |
| R2 | Validate CV, 300-word statement, club availability and open campaign before storing; invalid submission stores nothing. |
| R3 | Duplicate same-position application returns 409 and existing ID A01; another position is independent. |
| R4 | Review/note changes affect only the selected application; A01 does not change A02. |
| R5 | Sequential first-available slot/interviewer/room scheduling, Shortlisted only, qualification and both availabilities, one 15/20/30-minute duration, no student overlap; impossible assignments remain Unassigned with reasons. |
| R6 | Recheck every edit; actual applicant/interviewer/room overlaps mark affected assignments and identify each other, including A01/A02 at 09:00–09:20. |
| R7 | Confirmation returns 409 with affected applications unless closed, all reviewed, every shortlist validly assigned and conflict-free; confirmed campaign/application/schedule mutations return 409. |
| R8 | Assigned interviewer only, one assessment after confirmation and interview completion; Executive decisions per application, publication exposes own result and notification. |
| S1 | Parameterized queries; allowlisted sort/filter identifiers; injection strings and MongoDB operators cannot bypass login or leak lists or cause 500. |
| S2 | No secrets in any branch/commit or fallback keys; missing JWT_SECRET prevents startup. Document history-search and missing-secret checks. |
| S3 | Attacker Origin receives neither wildcard CORS nor reflected origin; proxy needs no CORS, explicit allowlist from CORS_ORIGIN if needed. |
| S4 | Enforce role and record ownership on every route/list/CV/assessment; 401 without token, 403/404 for unauthorized callers; no screening-note text in any permitted Applicant/Interviewer GET before/after confirmation or assessment. |
| S5 | Refuse oversized PDF and HTML disguised as PDF without stored residue; genuine PDF with traversal filename stored under generated safe key and served as PDF. |

Tests: `npm test` in `server/`, real HTTP requests, create their own schema/data on an empty database, offline except an optional declared object-store host, finish within five minutes. Test names in English begin with R1–R8/S1–S5. Each negative security test includes an authorized successful request so a missing endpoint cannot pass. No skip/only/todo. Capture a meaningful red result and obtain authorization to commit the test before implementing its rule; review `git diff -- server/test` after every task. Never manufacture test-first history or weaken original assertions.

## Marking rehearsal

1. Use a clean copy retaining `.git` and `client/dist/`. Run `npm ci --ignore-scripts` in `server/`; no dependency requiring install scripts or runtime downloads. Native bcrypt, sharp, better-sqlite3 and an ORM requiring engine downloads are unsuitable. Hashing may use bcryptjs or Node crypto.scrypt; package choices still need a recorded team decision before implementation.
2. Marking uses Node 22 slim, one CPU, 1 GB RAM, at most 256 processes and offline PostgreSQL 17 or MongoDB 8. No reliance on team docker-compose. Start answering within 30 seconds.
3. Copy `.env.example` to `.env`; set PORT=3001, marking DATABASE_URL, random JWT_SECRET. Other variables retain example values; document every variable. Never include credentials in Git.
4. Run `npm test` against an empty database. On another empty database run seed and start.
5. Stop, reseed and start before EACH contract file and EACH BACKEND check. Each file/check creates its missing prerequisites through the API. Run `node contract-check.mjs --repo . --only <file.md>` per file; a static parse is not a live PASS. Inspect value differences. The checker README describes a single-process sequence; PA4's rubric explicitly requires fresh seed per file/check.
6. Walk C1–C11 from rebuilt dist through a localhost static server/proxy with external network blocked; include CV access, reasons, invalidated JWT handling, and restart without reseed to prove persistence.
7. Search all branches/commits for secrets and inspect original tests against final code. Keep genuine evidence under `checks/pa4/`; do not relabel old mock evidence as PA4 success.

## Required documentation and submission

Write BACKEND, API docs, brief, AI log, self-assessment and test names in English. Preserve actual Vietnamese user prompts verbatim with English context rather than inventing an English historical prompt.

BACKEND needs nine sections: Team; How to run (database/version, npm ci --ignore-scripts, env, seed/start/test and every variable); Demo accounts; Data model; Rules and checks (all 13 IDs with enforcement file, exact test name and independently runnable API prerequisites/requests, S2 commands); Uploads; Sign-in/token storage rationale; linked Product-owner decisions; Not done. Existing BACKEND is incomplete and must not be presented as a ready run guide.

| Criterion | Maximum |
|---|---:|
| 1. The contract, served | 15 |
| 2. The rules R1–R8 | 15 |
| 3. The whole flow on the real API | 10 |
| 4. Structure, database and seed | 5 |
| 5. Sign-in, JWT and roles | 10 |
| 6. The five security flaws S1–S5 | 15 |
| 7. Tests | 10 |
| 8. The brief and the rules file | 5 |
| 9. AI-LOG.md | 10 |
| 10. Commit history | 5 |
| Total | 100 |

One zip per team, folder itself including hidden `.git` and fresh `client/dist/`; exclude every `node_modules/`, `server/.env` and uploaded files. Required root BACKEND, brief, AI-LOG and SELF_ASSESSMENT_REPORT. Submit through one member's student account. Filename: `24127086-24127248-24127308_<evidence-backed-total>.zip`. Optional object-store `marking.env` goes beside the zip, never Git or inside it. No upload storage choice has been finalized in this cleanup task.

Late penalties: under two hours minus 20%; two to 24 hours minus 50%; later not accepted. The rubric also applies self-assessment honesty adjustments; consult its exact table before claiming marks.

User-directed exception: old log content is in `archive/pa3/AI-LOG.md`; root retains PA4 only. This differs from the rubric's earlier-entries-above instruction. The archive snapshot preserves the actual old contents and Git history remains intact.
