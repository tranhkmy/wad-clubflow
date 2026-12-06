# ClubFlow PA3 — Repository Rules

## Agent entry point — read before working

This is the common entry point for agents working for any team member. The member name below identifies the developer assignment, not a ClubFlow application access role. Reading these instructions alone is not a request to start implementation.

### Reading order

1. Read this file, then inspect `git status --short` and relevant diffs. Preserve pre-existing work; file existence or a previous log does not establish feature completion.
2. Read [the member work allocation](docs/planning/TEAM-WORK.md) and [the implementation plan](docs/planning/PA3-IMPLEMENTATION-PLAN.md) for ownership, sequencing and acceptance checks. The allocation is the current proposed working split; do not invent a teammate's approval or silently reassign it.
3. Read [the official PA3 rubric](docs/assignment/PA3-rubric-react-front-end.pdf) and [the final project brief](docs/assignment/ClubFlow-final-project-brief.pdf). Their C1–C11 flow, Fix these list and submission requirements are authoritative.
4. Read [FRONTEND.md](FRONTEND.md) for selected libraries, actual routes, demo-account status, cited decisions and gaps. BrowserRouter and plain CSS are selected; do not ask the same choice again unless the user requests a change.
5. Read [the API index](docs/api/README.md), the resource files relevant to the task and [the checker instructions](contract-check-README.md). Resolve draft/shared dependencies before connecting client callers; do not mistake a draft example or static parser result for a live API PASS.
6. Read [Thuý's handoff](docs/handoffs/thuy/README.md) and [the example state ledger](docs/handoffs/thuy/EXAMPLE-LEDGER.md) when working on a shared campaign/application/scheduling/result interface. They record integration questions for My/Tiến as well as Thuý. My/Tiến-assigned contract drafts now also have [My handoff](docs/handoffs/my/README.md), [Tiến handoff](docs/handoffs/tien/README.md) and a shared [contract integration review](docs/planning/CONTRACT-INTEGRATION.md). Read that review for current open decisions; named owners have not been claimed to approve the drafts.

### Find the requested member's work

Use the user's stated member identity and task. If the identity is already supplied in the conversation, keep using it. If an implementation task does not identify a member or ownership and the distinction affects what may be edited, ask a short clarification while continuing read-only inspection. Git identity may be checked for truthful authorship; it does not by itself authorize changing another member's files. A broad review request may inspect all packages without assigning implementation work.

| Member | Assigned steps | Client folders | Contract / shared responsibilities |
|---|---|---|---|
| My — Trần Hoàng Khánh My, 24127086 | C2, C8, C9; integration | `client/src/app/`, `client/src/shared/`, `client/src/styles/`, `client/src/features/auth/`, `client/src/features/schedule/` | API index/auth/errors, schedule contract, mock integration and final build |
| Thuý / Thuy — Nguyễn Trần Phương Thuý, 24127248 | C1, C3, C5, C6; Applicant side of C11 | `client/src/features/campaign/`, `client/src/features/applicant/` | Campaign, submission/own applications and notifications; collaborate on shared application fields |
| Tiến / Tien — Nguyễn Hoàng Tiến, 24127308 | C4, C7, C10; Executive side of C11 | `client/src/features/interview-setup/`, `client/src/features/review/`, `client/src/features/interviewer/`, `client/src/features/results/` | Setup/slots, review/CV/private notes, assessments and Executive results/publication |

Use TEAM-WORK.md for detailed handoffs and required checks. Coordinate shared application-resource edits between Thuý/Tiến and auth/schedule/server integration with My. Do not overwrite another owner's work or introduce a second auth/session system to bypass missing shared infrastructure. Describe a concrete needed shared change for review when it exceeds the current task's authorization.

### Work and handoff rules

- Work in the order: resolve relevant choices/contract → review and explicitly authorized contract commit → matching mock → endpoint-calling client features → actual checks/evidence. Technical choices do not substitute for cited product-owner answers. Do not fabricate missing checkpoints or history.
- Never commit, amend, push or create a PR without an explicit user request. Existing uncommitted setup remains a reviewable work group; do not silently bundle it with another member's changes.
- PA3 source is in `client/`; current contracts in `docs/api/`; mock workspace in `mock/`; current evidence in `checks/pa3/`. `archive/pa2/` is historical source/evidence, not the place to implement PA3 or claim fresh passing checks.
- Keep required root documents in place. Append actual requests in chronological order to `brief.md` and one truthful task entry under `## PA#3` in `AI-LOG.md`, including Changed, Rejected and checks actually run. Update FRONTEND's actual routes/decisions/not-done items when behavior changes.
- Before handing off, inspect `git diff -- docs/api mock` and any new/untracked files there. Record every requested contract/mock change in its `## Changes` section. State which steps work, which checks passed and which dependencies/checks are still unresolved; do not mark a member's package finished because its folders or draft contracts exist.

## PA3 source of truth and scope

- PA3 is the React front-end milestone. The PA3 rubric and the ClubFlow final project brief define the required C1–C11 flow and the Fix these list. Where the rubric leaves a product decision open, obtain and cite the team's decision in `FRONTEND.md`; do not invent one.
- Build the app in `client/` with Vite and React. Use a router for screens (React Router with `BrowserRouter` or `HashRouter`). The team must choose the router, CSS approach/framework, and any optional libraries; do not add a dependency beyond the required stack without approval.
- The API contract in `docs/api/` is authoritative for client requests and responses. Write and commit each endpoint contract before committing front-end code that calls it. Do not silently alter `docs/api/` or `mock/` to make a client implementation pass. Inspect `git diff -- docs/api mock` after related work; any contract/mock change must be explicitly requested and documented in that resource file's `## Changes` section.
- The client calls only relative `/api/...` paths. Configure Vite's dev and preview proxies to forward `/api` to the mock server.
- All data displayed on main-flow screens comes from the API. Do not hard-code sample entities, counts, schedules, or role identity in React components. Derive counts from API data.

## Required product behavior

- Implement every rubric flow step C1–C11: visitor campaign view; sign-in/sign-out for Executive, Applicant, and Interviewer; Executive campaign creation and interview setup; applicant submission and own applications; application review; schedule generation/editing/confirmation; interviewer assessments; and Executive result publication with applicant-visible results/notifications.
- Follow the final project brief's scope: one club, one active campaign, and one interview date per campaign; rooms are selected from the existing list. Do not add multi-club, simultaneous-campaign, room-creation, university verification, or other explicitly excluded scope.
- Use the PA3 example data and one consistent campaign timeline. Student A's Content and Communications applications, A01 and A02, are distinct records; a decision on one must never change the other.
- Campaign setup includes editable departments and positions, quotas, descriptions, requirements, dates, and instructions. Support draft saving, preview, and publication validation; invalid publication stays on screen with field-specific errors.
- Application submission includes student information, a PDF CV up to 5 MB, a motivation statement up to 300 words, and selected club-provided availability. A repeated submission for the same position opens the existing application; another position remains a separate application. A closed campaign returns a specific error while preserving entered values.
- CV screening updates only the selected application. Shortlisted applications alone proceed to scheduling. Reviewer notes are private to the Executive.
- Schedule generation follows the brief: select the first available time-slot/interviewer/room combination in sequence, subject to position qualification, both parties' availability, and room availability. Flag only real overlaps involving an applicant, interviewer, or room, with affected assignments and reasons.
- Confirmation requires a closed campaign, completed application reviews, a valid assignment for every shortlisted application, and no conflicts. Confirmation makes campaign configuration, applications, and schedule read-only. Interviewers and applicants can then see only their own confirmed schedules.
- An assigned Interviewer can see only assigned interviews and their applicants' CVs, and submits one assessment per completed interview. The Executive records Pass or Fail for each application and publishes results; applicants see only their own result and in-app notification.
- Enforce role-specific screens and actions. Protected routes redirect signed-out users to sign-in and return them to their requested route afterward. A user in the wrong role is denied access. Unknown routes show a not-found screen.
- Fix every rubric-listed problem: inconsistent timelines or titles, an unreadable list/details view at any width, incorrect counts, false conflicts, a person used as both applicant and interviewer, claims containing “verified,” and template footer content.
- Do not claim production security, real persistence, or notifications beyond the behavior the contract and mock actually provide.

## API, mock, and state handling

- `docs/api/README.md` documents the `/api` base path, `Authorization: Bearer <token>`, the team's chosen shared error shape and status codes, and every endpoint with its permitted roles and resource file. Each endpoint has field types/requirements/limits, success and applicable error answers, and at least one request/answer example.
- Contract examples must be executable and ordered for one freshly started mock. Use `{{token:<demo-account-name>}}` from the `FRONTEND.md` demo-account table where authorization is required.
- Keep a `## Changes` section at the end of every `docs/api/*.md` file, including `docs/api/README.md`. For each changed file, append a bullet at the bottom of that section in the format `- YYYY-MM-DD: <what changed and why>`. Use the date of the contract change, preserve existing entries in order, and never prepend a new entry or use a milestone label such as `PA4` in place of the date. Note any new fresh-seed prerequisite requests in the entry.
- `node mock/server.mjs` uses Node built-in modules only, reads fixtures from `mock/data/`, resets in-memory changes on restart, supports `normal`, `slow`, `error`, and `empty` modes, accepts the demo accounts, and logs each request.
- Every data screen presents a loading state, retryable error state, and meaningful empty state. Avoid duplicate requests; debounce or cancel API-backed search as appropriate. After mutations, render the API response without a full-page reload.
- Keep signed-in user/token in the shared auth context and use its hook. Every authenticated request sends the bearer token. Sign-out clears the shared session.

## Forms, semantics, and responsive behavior

- Every input has a visible associated `<label>`. Validate before submission; show field-specific errors beside the field and associate them accessibly. Map API 400 field errors to their fields, preserve entered values after errors, and prevent duplicate submissions while a request is pending.
- The application form rejects non-PDF CVs, files larger than 5 MB, and motivation statements longer than 300 words before sending.
- Use semantic landmarks, one `<h1>` per screen, a logical heading hierarchy, links for navigation, and buttons for actions. Keep keyboard focus visible and accessible names meaningful.
- Test every documented route at 360, 768, and 1280 px. No page-level horizontal scrolling or clipped content; standalone buttons and links are at least 44 px high at 360 px. Wide tables may scroll within their own wrapper.
- Validate the rendered HTML of the main screens with W3C Nu; target zero errors.

## Verification and evidence

- Build the final app with `npm run build` from `client/`; keep the resulting `client/dist/` in the submission. Verify the build through `npx vite preview` with the API proxy. Do not include `node_modules/` in the submission.
- Test the complete C1–C11 flow with every demo role, every route opened directly and after reload, browser Back behavior, role restrictions, and all four mock modes. Run every example in `docs/api/` against a freshly started mock using `node contract-check.mjs --repo .` (plus `--base` if needed).
- Capture only genuine results. Record failures, fixes, and checks actually run; label blocked or untested checks honestly. Do not invent prompts, decisions, users, test results, screenshots, scores, or commits.
- `FRONTEND.md` contains every rubric section: team, run/preview instructions, demo accounts, routes with roles/steps/endpoints, cited product-owner decisions, libraries, and not-done items.
- `brief.md` preserves the actual PA3 assistant prompts in chronological order. `AI-LOG.md` retains PA2 entries and has a `## PA3` section with one truthful entry per assistant task, including `Changed` and `Rejected` and the checks that informed them. `SELF_ASSESSMENT_REPORT.md` has one evidence-backed row for each of the nine PA3 criteria and an honest total.
- The final archive contains the repository folder including `.git`, keeps `client/dist/`, and excludes `node_modules/`.

## Git workflow

- Preserve teammate work. Inspect status and relevant diffs before editing; keep API-contract commits before mock/client use and make meaningful commits for work groups under the actual contributor's Git identity.
- Make a commit before each assistant implementation request so its resulting changes can be reviewed as a distinct diff. Never reconstruct or fabricate history after the work.
- Do not commit, amend, push, or create a PR unless explicitly requested.
