# ClubFlow — PA4 backend foundation

The Express/PostgreSQL PA4 domains are integrated locally: all 27 contracted endpoints are present, including private CV submission, scheduling/confirmation and published results/notifications. The first independently seeded checker rehearsal passed 118/118 examples. See [current backend guide](BACKEND.md), [integration evidence](checks/pa4/THUY-MERGED-ACCEPTANCE.md) and [handoff](docs/handoffs/pa4/INTEGRATION-HANDOFF.md) for actual verification and limits. This does not claim a remote push, submission or final score.

## Start here

Read [the supplied PA4 assignment materials](docs/assignment/README.md), [requirements guide](docs/assignment/PA4-REQUIREMENTS.md), [repository rules](AGENTS.md), [current API contract](docs/api/README.md) and [backend design](BACKEND.md). The [step-by-step PA4 planning prompt](docs/planning/PA4-PLAN-PROMPT.md) proposes the three-member workflow; it does not implement the server or claim teammate approval. My, Thuý and Tiến's original allocation is preserved in [the PA3 archive](archive/pa3/docs/planning/TEAM-WORK.md) as historical context. PA5 requirements have not been supplied.

## Run the backend

Use Node 22+ and PostgreSQL 17. From server/, run npm ci --ignore-scripts, configure a new .env from .env.example, then npm run seed and npm start. Keep a separate disposable test database in ignored .env.test for npm test; preserve existing local files. See [BACKEND.md](BACKEND.md) for variables, commands and limits and [the teammate handoff](docs/handoffs/pa4/FOUNDATION-HANDOFF.md) for integration interfaces. [Acceptance](checks/pa4/FOUNDATION-ACCEPTANCE.md) separates verified foundation behavior from deferred PA4 features.

## Run the frontend

For PA4 run Express with the client dev/preview proxy. The mock remains available as a historical frontend reference; it is not graded as the PA4 backend and does not implement the revised PA4 contract. From root:

```sh
node mock/server.mjs
```

In another terminal:

```sh
cd client
npm ci
npm run dev
```

Use Node `^20.19.0 || >=22.12.0` for the existing frontend. Build and preview from `client/` with `npm run build` and `npx vite preview --host 127.0.0.1`. Both Vite modes forward relative `/api` to localhost:3001. The Express foundation also uses that port by default; its domain endpoints are still pending. The mock remains the reference for existing frontend flows and does not prove PA4 integration. See [FRONTEND.md](FRONTEND.md) for routes and demo accounts.

## Repository map

| Location | Purpose |
|---|---|
| `client/`, `client/dist/` | Active React source and retained build; rebuild after real-backend integration |
| `server/` | Shared Express/DB/seed/auth foundation; domain handlers pending |
| `docs/api/` | Current PA4 API contracts; preserved during cleanup |
| `docs/assignment/` | Supplied PA4 rubric and current final brief |
| `BACKEND.md` | Foundation run guide, implemented schema/seed/auth, checks and remaining work |
| `mock/` | Retained runnable PA3 reference for frontend work |
| `checks/pa4/` | Foundation runtime evidence plus historical preparation/static baselines |
| `archive/pa3/` | Previous milestone-only records and byte-preserved snapshots |
| `archive/pa2/` | Previous prototype and evidence |
| `contract-check.mjs`, `contract-check-README.md` | Unmodified supplied checker and instructions |

Root brief, AI log and self-assessment now focus on PA4. Their previous content is preserved in the archive. At the user's instruction, old AI-log entries are archived instead of retained above PA4 in root, which differs from the rubric's wording.

Deadline: December 7, 2026, 22:00 Asia/Saigon. Submission retains `.git` and rebuilt `client/dist/`, excludes dependencies, `.env` and uploaded files. Consult the rubric before packaging; no submission archive or final score has been produced.
