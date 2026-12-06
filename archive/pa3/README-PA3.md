# ClubFlow — PA3 React Front-End

ClubFlow is a recruitment app for club executives, applicants, and interviewers. The routed React client runs against a Node.js mock that loads a published campaign and keeps changes in memory. The mock supports demo sign-in, PDF application submission, application review, interview setup and scheduling, interviewer assessments, and result publication with in-app notifications. Creating, saving, and publishing a campaign draft is not supported by the PA3 mock.

## Run locally

Use Node `^20.19.0 || >=22.12.0`. From the repository root, start the mock (no dependency install needed):

```sh
node mock/server.mjs
```

In a second terminal:

```sh
cd client
npm ci
npm run dev
```

Open the URL Vite prints (normally `http://127.0.0.1:5173`). To build and serve the production preview instead, run from `client/`:

```sh
npm run build
npx vite preview --host 127.0.0.1
```

Both Vite modes proxy relative `/api` requests to the mock at `http://localhost:3001`. See [FRONTEND.md](FRONTEND.md) for demo accounts, routes, mock modes, and known limitations.

## Verification

The [PA3 verification report](checks/pa3/FULL-CHECK.md) records the production build and preview, a normal-mode browser audit at 360, 768, and 1280 px, smoke checks in all four mock modes, and 88/88 examples passing against the historical PA3 contract. The current [API contract](docs/api/README.md) targets PA4 and is not the test suite for the preserved PA3 mock. Its [static check](checks/pa4/STEP-2-CONTRACTS.md) does not establish live API compatibility.

## Repository guide

| Location | Purpose |
|---|---|
| `client/` | React source and the production build in `client/dist/` |
| `mock/` | Runnable in-memory API and PA3 fixtures |
| [`docs/api/`](docs/api/README.md) | API conventions, endpoint index, and request/response examples |
| [`docs/assignment/`](docs/assignment/) | PA3 rubric and final project brief |
| [`checks/pa3/`](checks/pa3/) | PA3 build, browser, and mock verification evidence |
| [`archive/pa2/`](archive/pa2/README.md) | Preserved PA2 prototype and historical evidence |

See [the documentation map](docs/README.md), [team work allocation](docs/planning/TEAM-WORK.md), and [self-assessment](SELF_ASSESSMENT_REPORT.md) for project records. The PA3 submission archive retains `.git` and `client/dist/` and excludes `node_modules/`.
