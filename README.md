# ClubFlow

ClubFlow manages recruitment for one club, with one current campaign and a read-only history of past seasons. The workflow covers publication, applications and CV screening, interview scheduling, assessments, and applicant results.

Before publishing results, an Executive can choose **Manage campaign** then **Cancel campaign** and confirm to end a season early. Cancelled records remain read-only. After publishing final results, the Executive can choose **Archive campaign** in Results or Campaign history. The campaign becomes Archived. A separate **Create campaign** action starts a private draft only when no current campaign exists. Publishing edits updates the same campaign. Campaign history retains the previous season, including its original club name, applications, interviews, CVs and results. Existing installations should run `npm --prefix server run migrate` before starting the updated API. This preserves records without reseeding.

Applicants browse the active published campaign and can submit while applications are open. My applications retains their own submissions and published outcomes across seasons. Interviewers see active assignments in My interviews and only their own confirmed past assignments in Campaign history. Archived interviews are read-only.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, React Router (BrowserRouter), plain CSS |
| API | Node.js 22.12+, Express, JWT |
| Persistence | PostgreSQL 17 through pg; private local PDF storage |
| Checks | Prettier, ESLint, node:test/assert/fetch, GitHub Actions |

## Development setup

Install the locked dependencies without lifecycle scripts:

```sh
npm ci --ignore-scripts
npm --prefix client ci --ignore-scripts
npm --prefix server ci --ignore-scripts
```

Copy `server/.env.example` to `server/.env` only if a local file does not already exist. Configure all five variables using [BACKEND.md](BACKEND.md#2-how-to-run) and [HARNESS.md](HARNESS.md#3-how-to-run-them). Use your own disposable PostgreSQL database for seed and a separate disposable test database through `server/.env.test`. Never reset a shared database. Environment files and CV uploads stay private.

For a disposable demo, seed explicitly, then start the API:

```sh
npm --prefix server run seed
npm --prefix server start
```

In a second terminal:

```sh
npm --prefix client run dev
```

Open `http://localhost:5173`. Both Vite dev and preview proxy `/api` to `http://localhost:3001`. Ordinary API startup preserves data. On Windows, use `npm.cmd` if PowerShell blocks `npm.ps1`.

## Verification

```sh
npm run format:check
npm run lint
npm test
npm run build
npm run docs:api:check
```

Preview the retained production build with `npm --prefix client run preview`. [HARNESS.md](HARNESS.md) documents local/CI gates and the exact scope of historical evidence. Run contract examples against a fresh seed per resource, as specified in [docs/api/README.md](docs/api/README.md).

## Project structure

```text
client/
  src/
    api/          # Shared HTTP and protected CV requests
    app/          # Router and API-backed route adapters
    components/   # Shared form and state UI
    context/      # One auth/session context
    pages/        # Screens grouped by domain
    styles/       # Bundled plain CSS
    utils/        # Pure form models and validation
  dist/           # Retained build required by the PA rubrics
server/
  src/
    config/       # Single environment reader
    routes/       # Paths and authentication/role middleware
    controllers/  # Request/response handlers
    services/     # Scheduling model, PDF parsing and private file reads
    repositories/ # SQL, projections and transactional workflow rules
    validators/   # Campaign/setup request validation
    middleware/   # Verified JWT identity and roles
    db/           # Pool, safe namespace and campaign locks
    shared/       # Errors, passwords and shared input checks
  db/             # Versioned SQL migrations and explicit seed
  test/           # Original HTTP/security/seed tests
  test-support/   # Isolated test fixtures
scripts/          # Gate demonstration and combined API documentation
```

The single reading entry for architecture and the complete API contract is [docs/api-architecture.md](docs/api-architecture.md). Its contract sections are generated from the required per-resource files in `docs/api/`; regenerate with `npm run docs:api`. Keep those files for PA3/PA4 compliance and the original checker.

## Course records

[FRONTEND.md](FRONTEND.md) and [BACKEND.md](BACKEND.md) retain required run guides. [AI-LOG.md](AI-LOG.md), [brief.md](brief.md), [HARNESS.md](HARNESS.md), and [SELF_ASSESSMENT_REPORT.md](SELF_ASSESSMENT_REPORT.md) retain actual task/evidence records. The Markdown assessment is the PA5 dossier, not the PA6 PDF template.

[docs/assignment/](docs/assignment/README.md) contains the supplied rubrics. [checks/](checks/README.md), `archive/`, and the historical `mock/` preserve evidence needed for workflow review. They are not production services. Git history and archives are retained.

PA6 is online on December 29, 2026; materials are due December 27 at 22:00 Asia/Saigon. The demo may use improvements after PA5, with the demonstrated commit pushed before the slot and no uncommitted code changes. See [PA6 requirements](docs/assignment/PA6-REQUIREMENTS.md). This local cleanup does not publish a commit or submit course materials.
